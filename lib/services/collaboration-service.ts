/**
 * Collaboration Service
 * خدمة التعاون والمشاركة المتقدمة
 */

import { EventEmitter } from "events";

export interface Collaborator {
  id: string;
  name: string;
  email: string;
  role: "owner" | "editor" | "viewer" | "commenter";
  joinedAt: Date;
  lastActive: Date;
}

export interface SharedProject {
  id: string;
  name: string;
  owner: string;
  collaborators: Collaborator[];
  createdAt: Date;
  updatedAt: Date;
  permissions: {
    canEdit: boolean;
    canComment: boolean;
    canShare: boolean;
    canDownload: boolean;
  };
}

export interface Comment {
  id: string;
  author: string;
  content: string;
  timestamp: number;
  resolved: boolean;
  replies: Comment[];
}

export interface Activity {
  id: string;
  type: "edit" | "comment" | "share" | "export" | "upload";
  user: string;
  timestamp: Date;
  description: string;
  changes?: Record<string, any>;
}

export interface RealTimeUpdate {
  type: "edit" | "comment" | "cursor" | "selection";
  user: string;
  data: any;
  timestamp: Date;
}

class CollaborationService extends EventEmitter {
  private projects: Map<string, SharedProject> = new Map();
  private comments: Map<string, Comment[]> = new Map();
  private activities: Map<string, Activity[]> = new Map();
  private activeUsers: Map<string, Set<string>> = new Map();

  /**
   * Create shared project
   */
  createSharedProject(
    name: string,
    owner: string,
    permissions?: Partial<SharedProject["permissions"]>
  ): SharedProject {
    const project: SharedProject = {
      id: `proj_${Date.now()}`,
      name,
      owner,
      collaborators: [
        {
          id: owner,
          name: owner,
          email: `${owner}@example.com`,
          role: "owner",
          joinedAt: new Date(),
          lastActive: new Date(),
        },
      ],
      createdAt: new Date(),
      updatedAt: new Date(),
      permissions: {
        canEdit: true,
        canComment: true,
        canShare: true,
        canDownload: true,
        ...permissions,
      },
    };

    this.projects.set(project.id, project);
    this.activities.set(project.id, []);
    this.comments.set(project.id, []);
    this.activeUsers.set(project.id, new Set());

    this.emit("projectCreated", project);
    return project;
  }

  /**
   * Add collaborator
   */
  addCollaborator(
    projectId: string,
    collaborator: Omit<Collaborator, "joinedAt" | "lastActive">
  ): Collaborator {
    const project = this.projects.get(projectId);
    if (!project) {
      throw new Error("Project not found");
    }

    const newCollaborator: Collaborator = {
      ...collaborator,
      joinedAt: new Date(),
      lastActive: new Date(),
    };

    project.collaborators.push(newCollaborator);
    project.updatedAt = new Date();

    this.logActivity(projectId, {
      type: "share",
      user: "system",
      description: `Added ${collaborator.name} as ${collaborator.role}`,
    });

    this.emit("collaboratorAdded", { projectId, collaborator: newCollaborator });
    return newCollaborator;
  }

  /**
   * Remove collaborator
   */
  removeCollaborator(projectId: string, collaboratorId: string): boolean {
    const project = this.projects.get(projectId);
    if (!project) {
      throw new Error("Project not found");
    }

    const index = project.collaborators.findIndex((c) => c.id === collaboratorId);
    if (index === -1) {
      return false;
    }

    const removed = project.collaborators[index];
    project.collaborators.splice(index, 1);
    project.updatedAt = new Date();

    this.logActivity(projectId, {
      type: "share",
      user: "system",
      description: `Removed ${removed.name} from project`,
    });

    this.emit("collaboratorRemoved", { projectId, collaboratorId });
    return true;
  }

  /**
   * Add comment
   */
  addComment(
    projectId: string,
    author: string,
    content: string,
    timestamp: number = Date.now()
  ): Comment {
    const project = this.projects.get(projectId);
    if (!project) {
      throw new Error("Project not found");
    }

    const comment: Comment = {
      id: `comment_${Date.now()}`,
      author,
      content,
      timestamp,
      resolved: false,
      replies: [],
    };

    const comments = this.comments.get(projectId) || [];
    comments.push(comment);
    this.comments.set(projectId, comments);

    this.logActivity(projectId, {
      type: "comment",
      user: author,
      description: `Added comment: "${content.substring(0, 50)}..."`,
    });

    this.emit("commentAdded", { projectId, comment });
    return comment;
  }

  /**
   * Reply to comment
   */
  replyToComment(
    projectId: string,
    commentId: string,
    author: string,
    content: string
  ): Comment {
    const comments = this.comments.get(projectId) || [];
    const comment = this.findComment(comments, commentId);

    if (!comment) {
      throw new Error("Comment not found");
    }

    const reply: Comment = {
      id: `reply_${Date.now()}`,
      author,
      content,
      timestamp: Date.now(),
      resolved: false,
      replies: [],
    };

    comment.replies.push(reply);

    this.logActivity(projectId, {
      type: "comment",
      user: author,
      description: `Replied to comment from ${comment.author}`,
    });

    this.emit("replyAdded", { projectId, commentId, reply });
    return reply;
  }

  /**
   * Resolve comment
   */
  resolveComment(projectId: string, commentId: string): boolean {
    const comments = this.comments.get(projectId) || [];
    const comment = this.findComment(comments, commentId);

    if (!comment) {
      return false;
    }

    comment.resolved = true;

    this.logActivity(projectId, {
      type: "comment",
      user: "system",
      description: `Resolved comment from ${comment.author}`,
    });

    this.emit("commentResolved", { projectId, commentId });
    return true;
  }

  /**
   * Log activity
   */
  private logActivity(
    projectId: string,
    activity: Omit<Activity, "id" | "timestamp">
  ): void {
    const activities = this.activities.get(projectId) || [];
    const newActivity: Activity = {
      id: `activity_${Date.now()}`,
      timestamp: new Date(),
      ...activity,
    };

    activities.push(newActivity);
    this.activities.set(projectId, activities);

    this.emit("activityLogged", { projectId, activity: newActivity });
  }

  /**
   * Get activity log
   */
  getActivityLog(projectId: string, limit: number = 50): Activity[] {
    const activities = this.activities.get(projectId) || [];
    return activities.slice(-limit);
  }

  /**
   * Get comments
   */
  getComments(projectId: string): Comment[] {
    return this.comments.get(projectId) || [];
  }

  /**
   * Broadcast real-time update
   */
  broadcastUpdate(projectId: string, update: RealTimeUpdate): void {
    const activeUsers = this.activeUsers.get(projectId);
    if (activeUsers) {
      this.emit("realtimeUpdate", { projectId, update, recipients: Array.from(activeUsers) });
    }
  }

  /**
   * Set user as active
   */
  setUserActive(projectId: string, userId: string): void {
    let activeUsers = this.activeUsers.get(projectId);
    if (!activeUsers) {
      activeUsers = new Set();
      this.activeUsers.set(projectId, activeUsers);
    }

    activeUsers.add(userId);
    this.emit("userActive", { projectId, userId });
  }

  /**
   * Set user as inactive
   */
  setUserInactive(projectId: string, userId: string): void {
    const activeUsers = this.activeUsers.get(projectId);
    if (activeUsers) {
      activeUsers.delete(userId);
      this.emit("userInactive", { projectId, userId });
    }
  }

  /**
   * Get active users
   */
  getActiveUsers(projectId: string): string[] {
    const activeUsers = this.activeUsers.get(projectId);
    return activeUsers ? Array.from(activeUsers) : [];
  }

  /**
   * Get project
   */
  getProject(projectId: string): SharedProject | undefined {
    return this.projects.get(projectId);
  }

  /**
   * List projects
   */
  listProjects(): SharedProject[] {
    return Array.from(this.projects.values());
  }

  /**
   * Find comment recursively
   */
  private findComment(comments: Comment[], commentId: string): Comment | null {
    for (const comment of comments) {
      if (comment.id === commentId) {
        return comment;
      }
      const found = this.findComment(comment.replies, commentId);
      if (found) {
        return found;
      }
    }
    return null;
  }
}

export const collaborationService = new CollaborationService();

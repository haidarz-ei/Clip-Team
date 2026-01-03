import { db } from "./db";
import {
  users, clips, subscriptions,
  type User, type InsertUser,
  type Clip, type InsertClip,
  type Subscription, type InsertSubscription
} from "@shared/schema";
import { eq } from "drizzle-orm";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>; // Kept for compat if needed, but username might not exist in auth model? Auth model has email.
  createUser(user: InsertUser): Promise<User>;

  getClips(): Promise<Clip[]>;
  getClip(id: number): Promise<Clip | undefined>;
  createClip(clip: InsertClip): Promise<Clip>;
  deleteClip(id: number): Promise<void>;

  createSubscription(sub: InsertSubscription): Promise<Subscription>;
  getSubscriptionByUserId(userId: string): Promise<Subscription | undefined>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByUsername(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  async getClips(): Promise<Clip[]> {
    return await db.select().from(clips);
  }

  async getClip(id: number): Promise<Clip | undefined> {
    const [clip] = await db.select().from(clips).where(eq(clips.id, id));
    return clip;
  }

  async createClip(clip: InsertClip): Promise<Clip> {
    const [newClip] = await db.insert(clips).values(clip).returning();
    return newClip;
  }

  async deleteClip(id: number): Promise<void> {
    await db.delete(clips).where(eq(clips.id, id));
  }

  async createSubscription(sub: InsertSubscription): Promise<Subscription> {
    const [newSub] = await db.insert(subscriptions).values(sub).returning();
    return newSub;
  }

  async getSubscriptionByUserId(userId: string): Promise<Subscription | undefined> {
    const [sub] = await db.select().from(subscriptions).where(eq(subscriptions.userId, userId));
    return sub;
  }
}

export const storage = new DatabaseStorage();

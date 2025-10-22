import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { eq, desc } from "drizzle-orm";
import { type IStorage } from "./storage";
import { siteConfig, quoteRequests, adminUsers, type SiteConfig, type InsertSiteConfig, type QuoteRequest, type InsertQuoteRequest, type AdminUser, type InsertAdminUser } from "@shared/schema";

export class PostgresStorage implements IStorage {
  private db;

  constructor() {
    if (!process.env.DATABASE_URL) {
      throw new Error("DATABASE_URL is not set");
    }
    const sql = neon(process.env.DATABASE_URL);
    this.db = drizzle(sql, { schema: { siteConfig, quoteRequests, adminUsers } });
  }

  async getAdminUser(id: string): Promise<AdminUser | undefined> {
    try {
      const result = await this.db.select().from(adminUsers).where(eq(adminUsers.id, id));
      return result?.[0];
    } catch (error) {
      console.error('Error getting admin user:', error);
      return undefined;
    }
  }

  async getAdminUserByEmail(email: string): Promise<AdminUser | undefined> {
    try {
      const result = await this.db.select().from(adminUsers).where(eq(adminUsers.email, email));
      return result?.[0];
    } catch (error) {
      console.error('Error getting admin user by email:', error);
      return undefined;
    }
  }

  async createAdminUser(user: InsertAdminUser): Promise<AdminUser> {
    const result = await this.db.insert(adminUsers).values(user).returning();
    return result[0];
  }

  async getSiteConfig(): Promise<SiteConfig | undefined> {
    try {
      const result = await this.db.select().from(siteConfig).limit(1);
      return result?.[0];
    } catch (error) {
      console.error('Error getting site config:', error);
      return undefined;
    }
  }

  async updateSiteConfig(config: InsertSiteConfig): Promise<SiteConfig> {
    const existing = await this.getSiteConfig();
    
    if (existing) {
      const result = await this.db
        .update(siteConfig)
        .set({ ...config, updatedAt: new Date() })
        .where(eq(siteConfig.id, existing.id))
        .returning();
      return result[0];
    } else {
      const result = await this.db.insert(siteConfig).values(config).returning();
      return result[0];
    }
  }

  async createQuoteRequest(quote: InsertQuoteRequest): Promise<QuoteRequest> {
    const result = await this.db.insert(quoteRequests).values(quote).returning();
    return result[0];
  }

  async getQuoteRequests(): Promise<QuoteRequest[]> {
    return await this.db.select().from(quoteRequests).orderBy(desc(quoteRequests.createdAt));
  }

  async getQuoteRequest(id: string): Promise<QuoteRequest | undefined> {
    try {
      const result = await this.db.select().from(quoteRequests).where(eq(quoteRequests.id, id));
      return result?.[0];
    } catch (error) {
      console.error('Error getting quote request:', error);
      return undefined;
    }
  }
}

export const storage = new PostgresStorage();

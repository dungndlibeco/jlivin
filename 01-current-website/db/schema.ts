import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";
export const siteContent = sqliteTable("site_content", {
  id: text("id").primaryKey(),
  payload: text("payload").notNull(),
  updatedAt: text("updated_at").notNull(),
});

export const memberCodes=sqliteTable("member_codes",{
 userId:text("user_id").primaryKey(),
 code:text("code").notNull().unique(),
 email:text("email").notNull(),
 createdAt:text("created_at").notNull(),
 active:integer("active",{mode:"boolean"}).notNull().default(true),
 pending:integer("pending",{mode:"boolean"}).notNull().default(false),
});

import { drizzle } from 'drizzle-orm/libsql';
import { eq } from 'drizzle-orm';
import { DatabaseService } from './db.js';
import { ChannelType, VariantType } from './Enums.js';
import { webhooksTable } from './db/schema.js';

describe('DatabaseService', () => {
  const db = drizzle('file::memory:');
  const database = new DatabaseService(db);

  beforeAll(async () => {
    await database.onModuleInit();
  });

  afterAll(() => db.$client.close());

  it('creates, pings, and removes a webhook subscription', async () => {
    const subscription = await database.createWebhook(
      'https://example.com/webhook',
      VariantType.FULL,
      ChannelType.SNAPSHOT,
    );

    expect(subscription).toMatchObject({
      url: 'https://example.com/webhook',
      variantType: VariantType.FULL,
      channelType: ChannelType.SNAPSHOT,
      lastSeen: 0,
    });
    expect(subscription.id).toMatch(
      /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i,
    );
    const anotherSubscription = await database.createWebhook(
      'https://example.com/another-webhook',
      VariantType.LITE,
      ChannelType.RELEASE,
    );
    expect(anotherSubscription.id).not.toBe(subscription.id);

    expect(await database.updateLastSeen(subscription.id)).toBe(true);
    const [updatedSubscription] = await db
      .select()
      .from(webhooksTable)
      .where(eq(webhooksTable.id, subscription.id));
    expect(updatedSubscription?.lastSeen).toBeGreaterThan(0);

    expect(await database.deleteWebhook(subscription.id)).toBe(true);
    expect(await database.deleteWebhook(anotherSubscription.id)).toBe(true);
    expect(await database.updateLastSeen(subscription.id)).toBe(false);
    expect(await database.deleteWebhook(subscription.id)).toBe(false);
  });
});

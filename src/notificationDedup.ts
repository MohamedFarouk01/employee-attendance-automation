export class NotificationDeduplicator {

  private processed = new Set<string>();

  registerIfNew(
    employeeId: number,
    date: string,
    notificationType: string
  ): boolean {

    const key = JSON.stringify([
      employeeId,
      date,
      notificationType
    ]);

    if (this.processed.has(key)) {
      return false;
    }

    this.processed.add(key);

    return true;
  }
}
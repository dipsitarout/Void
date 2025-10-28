export type LiveStats = {
  farmersHelped: number;
  accuracyRate: number; // 0-100
  supportAvailable: number; // hours or 24/7 flag simplified as 24
  cropsAnalyzed: number;
};

type Subscriber = (stats: LiveStats) => void;

class StatsService {
  private subscribers: Set<Subscriber> = new Set();
  private intervalId: number | null = null;
  private current: LiveStats = {
    farmersHelped: 75000,
    accuracyRate: 96.5,
    supportAvailable: 24,
    cropsAnalyzed: 500,
  };

  subscribe(callback: Subscriber): () => void {
    this.subscribers.add(callback);
    callback(this.current);
    this.ensureTicking();
    return () => {
      this.subscribers.delete(callback);
      if (this.subscribers.size === 0) this.stopTicking();
    };
  }

  private ensureTicking() {
    if (this.intervalId != null) return;
    this.intervalId = (setInterval(() => {
      this.tick();
    }, 2000) as unknown) as number;
  }

  private stopTicking() {
    if (this.intervalId != null) {
      clearInterval(this.intervalId as unknown as number);
      this.intervalId = null;
    }
  }

  private tick() {
    const deltaFarmers = Math.floor(Math.random() * 200) + 50; // +50..+249
    const deltaCrops = Math.floor(Math.random() * 5) + 1; // +1..+5
    const deltaAccuracy = (Math.random() - 0.5) * 0.4; // -0.2..+0.2

    this.current = {
      farmersHelped: this.current.farmersHelped + deltaFarmers,
      accuracyRate: Math.max(92, Math.min(99.9, this.current.accuracyRate + deltaAccuracy)),
      supportAvailable: 24,
      cropsAnalyzed: this.current.cropsAnalyzed + deltaCrops,
    };

    this.subscribers.forEach((cb) => cb(this.current));
  }
}

export const statsService = new StatsService();



export type DemoSession = { id: string; title: string; recordedAt: string; observationCount: number; label: "示範資料" };
export interface TrainingRepository { list(): Promise<DemoSession[]>; }
export class MockTrainingRepository implements TrainingRepository {
  async list(): Promise<DemoSession[]> { return [{ id: "demo", title: "工作台互動範例", recordedAt: "2026-10-19", observationCount: 3, label: "示範資料" }]; }
}
export const trainingRepository: TrainingRepository = new MockTrainingRepository();

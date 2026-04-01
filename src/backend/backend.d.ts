import { ActorSubclass } from "@dfinity/agent";

export interface BackendActor {
  // Video Feed
  addVideo(title: string, description: string, blobUrl: string, thumbnailUrl: string, category: string): Promise<bigint>;
  getVideos(): Promise<Array<[bigint, string, string, string, string, string, bigint]>>;
  incrementVideoView(id: bigint): Promise<void>;

  // Mirror Mural
  addMirrorPost(text: string, imageUrl: string): Promise<bigint>;
  getMirrorPosts(): Promise<Array<[bigint, string, string]>>;

  // Journal
  addJournalEntry(content: string): Promise<bigint>;
  getJournalEntries(): Promise<Array<[bigint, string]>>;

  // Quilt
  addQuiltPatch(text: string, color: string, imageUrl: string): Promise<bigint>;
  getQuiltPatches(): Promise<Array<[bigint, string, string, string]>>;

  // Collaborative Story
  addStorySentence(sentence: string): Promise<void>;
  getStorySentences(): Promise<string[]>;

  // Compliments
  addCompliment(message: string): Promise<bigint>;
  getCompliments(): Promise<Array<[bigint, string]>>;

  // Affirmations
  addAffirmation(text: string): Promise<bigint>;
  getAffirmations(): Promise<Array<[bigint, string]>>;

  // Story Circles
  addStoryCircle(title: string, content: string): Promise<bigint>;
  getStoryCircles(): Promise<Array<[bigint, string, string]>>;
}

declare const backend: BackendActor;
export default backend;

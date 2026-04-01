import Array "mo:base/Array";

persistent actor {

  // ── State ────────────────────────────────────────────────────────────────

  stable var videoCounter : Nat = 0;
  stable var mirrorCounter : Nat = 3;
  stable var journalCounter : Nat = 2;
  stable var quiltCounter : Nat = 4;
  stable var complimentCounter : Nat = 3;
  stable var storyCounter : Nat = 2;
  stable var affirmationCounter : Nat = 5;

  stable var videoIds : [Nat] = [];
  stable var videoTitles : [Text] = [];
  stable var videoDescriptions : [Text] = [];
  stable var videoBlobUrls : [Text] = [];
  stable var videoThumbnailUrls : [Text] = [];
  stable var videoCategories : [Text] = [];
  stable var videoViewCounts : [Nat] = [];

  stable var mirrorIds : [Nat] = [0, 1, 2];
  stable var mirrorTexts : [Text] = [
    "I am brave, kind, and always learning",
    "My scars tell the story of how I survived",
    "I love my laugh and the way I care for others."
  ];
  stable var mirrorImageUrls : [Text] = ["", "", ""];

  stable var journalIds : [Nat] = [0, 1];
  stable var journalContents : [Text] = [
    "Dear past me, you were stronger than you knew. Every hard moment made you who you are today.",
    "Dear 10-year-old me, stop worrying so much. You will find your people and they will love the real you."
  ];

  stable var quiltIds : [Nat] = [0, 1, 2, 3];
  stable var quiltTexts : [Text] = ["Curious & Creative", "Fearlessly Kind", "Future Engineer", "Always Dancing"];
  stable var quiltColors : [Text] = ["#FF5B7A", "#18B7B1", "#FFD34D", "#2F6DE1"];
  stable var quiltImageUrls : [Text] = ["", "", "", ""];

  stable var storySentences : [Text] = [
    "Once upon a time, a girl discovered a door no one else could see.",
    "She turned the handle slowly, her heart pounding with excitement.",
    "On the other side was a world where every girl's talent glowed like a lantern."
  ];

  stable var complimentIds : [Nat] = [0, 1, 2];
  stable var complimentMessages : [Text] = [
    "You are doing amazing, keep going!",
    "Your creativity inspires everyone around you.",
    "The world is better because you are in it."
  ];

  stable var affirmationIds : [Nat] = [0, 1, 2, 3, 4];
  stable var affirmationTexts : [Text] = [
    "I am enough exactly as I am.",
    "My voice matters and deserves to be heard.",
    "I am capable of achieving anything I set my mind to.",
    "I grow stronger every single day.",
    "I bring something unique and wonderful to this world."
  ];

  stable var storyCircleIds : [Nat] = [0, 1];
  stable var storyCircleTitles : [Text] = ["How I Learned to Speak Up", "The Day I Tried Something New"];
  stable var storyCircleContents : [Text] = [
    "I used to be so scared to raise my hand in class. One day my teacher asked a question and I just did it. My heart was racing but I got it right. That day changed everything.",
    "I signed up for robotics club even though I knew nothing about robots. It was terrifying and the best decision I ever made."
  ];

  // ── Video Feed ─────────────────────────────────────────────────────────────

  public func addVideo(title: Text, description: Text, blobUrl: Text, thumbnailUrl: Text, category: Text) : async Nat {
    let id = videoCounter;
    videoCounter += 1;
    videoIds := Array.append(videoIds, [id]);
    videoTitles := Array.append(videoTitles, [title]);
    videoDescriptions := Array.append(videoDescriptions, [description]);
    videoBlobUrls := Array.append(videoBlobUrls, [blobUrl]);
    videoThumbnailUrls := Array.append(videoThumbnailUrls, [thumbnailUrl]);
    videoCategories := Array.append(videoCategories, [category]);
    videoViewCounts := Array.append(videoViewCounts, [0]);
    id
  };

  public query func getVideos() : async [(Nat, Text, Text, Text, Text, Text, Nat)] {
    var result : [(Nat, Text, Text, Text, Text, Text, Nat)] = [];
    let n = videoIds.size();
    var i = 0;
    while (i < n) {
      result := Array.append(result, [(videoIds[i], videoTitles[i], videoDescriptions[i], videoBlobUrls[i], videoThumbnailUrls[i], videoCategories[i], videoViewCounts[i])]);
      i += 1;
    };
    result
  };

  public func incrementVideoView(id: Nat) : async () {
    let n = videoIds.size();
    let newCounts = Array.tabulate(n, func(i : Nat) : Nat {
      if (videoIds[i] == id) { videoViewCounts[i] + 1 } else { videoViewCounts[i] }
    });
    videoViewCounts := newCounts;
  };

  // ── Mirror Mural ───────────────────────────────────────────────────────────

  public func addMirrorPost(text: Text, imageUrl: Text) : async Nat {
    let id = mirrorCounter;
    mirrorCounter += 1;
    mirrorIds := Array.append(mirrorIds, [id]);
    mirrorTexts := Array.append(mirrorTexts, [text]);
    mirrorImageUrls := Array.append(mirrorImageUrls, [imageUrl]);
    id
  };

  public query func getMirrorPosts() : async [(Nat, Text, Text)] {
    var result : [(Nat, Text, Text)] = [];
    let n = mirrorIds.size();
    var i = 0;
    while (i < n) {
      result := Array.append(result, [(mirrorIds[i], mirrorTexts[i], mirrorImageUrls[i])]);
      i += 1;
    };
    result
  };

  // ── Journal ────────────────────────────────────────────────────────────────

  public func addJournalEntry(content: Text) : async Nat {
    let id = journalCounter;
    journalCounter += 1;
    journalIds := Array.append(journalIds, [id]);
    journalContents := Array.append(journalContents, [content]);
    id
  };

  public query func getJournalEntries() : async [(Nat, Text)] {
    var result : [(Nat, Text)] = [];
    let n = journalIds.size();
    var i = 0;
    while (i < n) {
      result := Array.append(result, [(journalIds[i], journalContents[i])]);
      i += 1;
    };
    result
  };

  // ── Quilt ──────────────────────────────────────────────────────────────────

  public func addQuiltPatch(text: Text, color: Text, imageUrl: Text) : async Nat {
    let id = quiltCounter;
    quiltCounter += 1;
    quiltIds := Array.append(quiltIds, [id]);
    quiltTexts := Array.append(quiltTexts, [text]);
    quiltColors := Array.append(quiltColors, [color]);
    quiltImageUrls := Array.append(quiltImageUrls, [imageUrl]);
    id
  };

  public query func getQuiltPatches() : async [(Nat, Text, Text, Text)] {
    var result : [(Nat, Text, Text, Text)] = [];
    let n = quiltIds.size();
    var i = 0;
    while (i < n) {
      result := Array.append(result, [(quiltIds[i], quiltTexts[i], quiltColors[i], quiltImageUrls[i])]);
      i += 1;
    };
    result
  };

  // ── Collaborative Story ────────────────────────────────────────────────────

  public func addStorySentence(sentence: Text) : async () {
    storySentences := Array.append(storySentences, [sentence]);
  };

  public query func getStorySentences() : async [Text] {
    storySentences
  };

  // ── Compliments ────────────────────────────────────────────────────────────

  public func addCompliment(message: Text) : async Nat {
    let id = complimentCounter;
    complimentCounter += 1;
    complimentIds := Array.append(complimentIds, [id]);
    complimentMessages := Array.append(complimentMessages, [message]);
    id
  };

  public query func getCompliments() : async [(Nat, Text)] {
    var result : [(Nat, Text)] = [];
    let n = complimentIds.size();
    var i = 0;
    while (i < n) {
      result := Array.append(result, [(complimentIds[i], complimentMessages[i])]);
      i += 1;
    };
    result
  };

  // ── Affirmations ───────────────────────────────────────────────────────────

  public func addAffirmation(text: Text) : async Nat {
    let id = affirmationCounter;
    affirmationCounter += 1;
    affirmationIds := Array.append(affirmationIds, [id]);
    affirmationTexts := Array.append(affirmationTexts, [text]);
    id
  };

  public query func getAffirmations() : async [(Nat, Text)] {
    var result : [(Nat, Text)] = [];
    let n = affirmationIds.size();
    var i = 0;
    while (i < n) {
      result := Array.append(result, [(affirmationIds[i], affirmationTexts[i])]);
      i += 1;
    };
    result
  };

  // ── Story Circles ──────────────────────────────────────────────────────────

  public func addStoryCircle(title: Text, content: Text) : async Nat {
    let id = storyCounter;
    storyCounter += 1;
    storyCircleIds := Array.append(storyCircleIds, [id]);
    storyCircleTitles := Array.append(storyCircleTitles, [title]);
    storyCircleContents := Array.append(storyCircleContents, [content]);
    id
  };

  public query func getStoryCircles() : async [(Nat, Text, Text)] {
    var result : [(Nat, Text, Text)] = [];
    let n = storyCircleIds.size();
    var i = 0;
    while (i < n) {
      result := Array.append(result, [(storyCircleIds[i], storyCircleTitles[i], storyCircleContents[i])]);
      i += 1;
    };
    result
  };

};

import fs from "fs";

export interface Video {
  id: string;
  url: string;
  title: string;
  selected: boolean;
  added_at: string;
}

const DB_FILE = "videos.json";

export const load = (): Video[] =>
  fs.existsSync(DB_FILE) ? JSON.parse(fs.readFileSync(DB_FILE, "utf8")) : [];

export const save = (data: Video[]) =>
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));

export const add = (video: Video) => {
  const all = load();
  if (!all.find((v) => v.id === video.id)) {
    all.push(video);
    save(all);
  }
};

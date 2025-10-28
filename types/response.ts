type Reference<T, R> = T extends "get" ? R : string | null;
interface GetsType<T> {
  contents: T[];
  totalCount: number;
  offset: number;
  limit: number;
}
type DateType = {
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  revisedAt: string;
};
type MediaType = {
  url: string;
  width: number;
  height: number;
};
type Structure<T, P> = T extends "get"
  ? { id: string } & DateType & Required<P>
  : T extends "gets"
    ? GetsType<{ id: string } & DateType & Required<P>>
    : Partial<DateType> & (T extends "patch" ? Partial<P> : P);

export type News<T = "get"> = Structure<
  T,
  {
    /**
     * タイトル
     */
    title: string;
    /**
     * 本文
     */
    body: any;
  }
>;

export type Booth<T = "get"> = Structure<
  T,
  {
    /**
     * 団体名
     */
    groupName: string;
    /**
     * 出店名
     */
    boothName: string;
    /**
     * 場所
     */
    location: string;
    /**
     * メイン画像
     */
    image: MediaType;
    /**
     * 本文
     */
    body: any;
    /**
     * マップ番号
     */
    locationNumber: number;
    /**
     * 階数
     */
    floor: number;
    /**
     * タグ
     */
    tag?: ("飲食" | "物販")[];
  }
>;

export interface EndPoints {
  get: {
    news: News<"get">;
    booth: Booth<"get">;
  };
  gets: {
    news: News<"gets">;
    booth: Booth<"gets">;
  };
  post: {
    news: News<"post">;
    booth: Booth<"post">;
  };
  put: {
    news: News<"put">;
    booth: Booth<"put">;
  };
  patch: {
    news: News<"patch">;
    booth: Booth<"patch">;
  };
}

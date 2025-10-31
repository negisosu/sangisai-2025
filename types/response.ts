type Reference<T, R> = T extends 'get' ? R : string | null;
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
}
type Structure<T, P> = T extends 'get'
  ? { id: string } & DateType & Required<P>
  : T extends 'gets'
  ? GetsType<{ id: string } & DateType & Required<P>>
  : Partial<DateType> & (T extends 'patch' ? Partial<P> : P);

export type news<T='get'> = Structure<
T,
{
  /**
   * タイトル
   */
  title: string
  /**
   * 本文
   */
  body: any
}>

export type booth<T='get'> = Structure<
T,
{
  /**
   * 団体名
   */
  groupName: string
  /**
   * 出店名
   */
  boothName: string
  /**
   * 場所
   */
  location: string
  /**
   * メイン画像
   */
  image: MediaType
  /**
   * 本文
   */
  body: any
  /**
   * 階数
   */
  floor: number
  /**
   * マップ番号
   */
  mapNumber: number
  /**
   * タグ
   */
  tag?: ('飲食' | '物販' | '展示' | 'イベント')[]
}>


export interface EndPoints {
  get: {
    'news': news<'get'>
    'booth': booth<'get'>
  }
  gets: {
    'news': news<'gets'>
    'booth': booth<'gets'>
  }
  post: {
    'news': news<'post'>
    'booth': booth<'post'>
  }
  put: {
    'news': news<'put'>
    'booth': booth<'put'>
  }
  patch: {
    'news': news<'patch'>
    'booth': booth<'patch'>
  }
}

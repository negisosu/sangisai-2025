/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/*
 * ---------------------------------------------------------------
 * ## THIS FILE WAS GENERATED VIA SWAGGER-TYPESCRIPT-API        ##
 * ##                                                           ##
 * ## AUTHOR: acacode                                           ##
 * ## SOURCE: https://github.com/acacode/swagger-typescript-api ##
 * ---------------------------------------------------------------
 */

export type GetNewsListData = {
  /** UUID */
  id: string;
  /** お知らせのタイトル */
  title: string;
  /** お知らせの本文 */
  body: string;
  /**
   * 作成日時
   * @format date-time
   */
  createdAt: string;
  /**
   * 更新日時
   * @format date-time
   */
  updatedAt: string;
}[];

export interface CreateNewsPayload {
  /** お知らせのタイトル */
  title: string;
  /** お知らせの本文 */
  body: string;
}

export interface CreateNewsData {
  /** UUID */
  id: string;
  /** お知らせのタイトル */
  title: string;
  /** お知らせの本文 */
  body: string;
  /**
   * 作成日時
   * @format date-time
   */
  createdAt: string;
  /**
   * 更新日時
   * @format date-time
   */
  updatedAt: string;
}

export interface GetNewsData {
  /** UUID */
  id: string;
  /** お知らせのタイトル */
  title: string;
  /** お知らせの本文 */
  body: string;
  /**
   * 作成日時
   * @format date-time
   */
  createdAt: string;
  /**
   * 更新日時
   * @format date-time
   */
  updatedAt: string;
}

export interface EditNewsPayload {
  /** お知らせのタイトル */
  title: string;
  /** お知らせの本文 */
  body: string;
}

export interface EditNewsData {
  /** UUID */
  id: string;
  /** お知らせのタイトル */
  title: string;
  /** お知らせの本文 */
  body: string;
  /**
   * 作成日時
   * @format date-time
   */
  createdAt: string;
  /**
   * 更新日時
   * @format date-time
   */
  updatedAt: string;
}

export interface DeleteNewsData {
  /** UUID */
  id: string;
  /** お知らせのタイトル */
  title: string;
  /** お知らせの本文 */
  body: string;
  /**
   * 作成日時
   * @format date-time
   */
  createdAt: string;
  /**
   * 更新日時
   * @format date-time
   */
  updatedAt: string;
}

/** ユーザー作成 */
export interface CreateUserPayload {
  /**
   * 学校指定のメールアドレス
   * @format email
   */
  email: string;
  /** 管理者判別 */
  admin: boolean;
}

export interface CreateUserData {
  /** UUID */
  id: string;
  /**
   * 学校指定のメールアドレス
   * @format email
   */
  email: string;
  /** 管理者判別 */
  admin: boolean;
}

export interface GetUserData {
  /** UUID */
  id: string;
  /**
   * 学校指定のメールアドレス
   * @format email
   */
  email: string;
  /** 管理者判別 */
  admin: boolean;
}

/** 複数のユーザー */
export type CreateManyUserPayload = {
  /**
   * 学校指定のメールアドレス
   * @format email
   */
  email: string;
  /** 管理者判別 */
  admin: boolean;
}[];

/** 複数の作成済みユーザー */
export type CreateManyUserData = {
  /** UUID */
  id: string;
  /**
   * 学校指定のメールアドレス
   * @format email
   */
  email: string;
  /** 管理者判別 */
  admin: boolean;
}[];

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

import {
  CreateNewsData,
  CreateNewsPayload,
  DeleteNewsData,
  EditNewsData,
  EditNewsPayload,
  GetNewsData,
  GetNewsListData,
} from "./data-contracts";
import { ContentType, HttpClient, RequestParams } from "./http-client";

export class News<
  SecurityDataType = unknown,
> extends HttpClient<SecurityDataType> {
  /**
   * No description
   *
   * @tags News
   * @name GetNewsList
   * @summary Get NewsList
   * @request GET:/news
   */
  getNewsList = (params: RequestParams = {}) =>
    this.request<
      GetNewsListData,
      | ({
          /** エラーメッセージ */
          message: string;
          /** エラーコード */
          code?: string;
        } & {
          /**
           * リクエストが不正です
           * @example "Invalid request parameters"
           */
          message?: string;
        })
      | ({
          /** エラーメッセージ */
          message: string;
          /** エラーコード */
          code?: string;
        } & {
          /**
           * 認証が必要です
           * @example "Authentication required"
           */
          message?: string;
        })
      | ({
          /** エラーメッセージ */
          message: string;
          /** エラーコード */
          code?: string;
        } & {
          /**
           * アクセスが拒否されました
           * @example "Access denied"
           */
          message?: string;
        })
      | ({
          /** エラーメッセージ */
          message: string;
          /** エラーコード */
          code?: string;
        } & {
          /**
           * サーバー内部エラーが発生しました
           * @example "Internal server error"
           */
          message?: string;
        })
    >({
      path: `/news`,
      method: "GET",
      format: "json",
      ...params,
    });
  /**
   * No description
   *
   * @tags News
   * @name CreateNews
   * @summary Create News
   * @request POST:/news
   */
  createNews = (data: CreateNewsPayload, params: RequestParams = {}) =>
    this.request<
      CreateNewsData,
      | ({
          /** エラーメッセージ */
          message: string;
          /** エラーコード */
          code?: string;
        } & {
          /**
           * リクエストが不正です
           * @example "Invalid request parameters"
           */
          message?: string;
        })
      | ({
          /** エラーメッセージ */
          message: string;
          /** エラーコード */
          code?: string;
        } & {
          /**
           * 認証が必要です
           * @example "Authentication required"
           */
          message?: string;
        })
      | ({
          /** エラーメッセージ */
          message: string;
          /** エラーコード */
          code?: string;
        } & {
          /**
           * アクセスが拒否されました
           * @example "Access denied"
           */
          message?: string;
        })
      | ({
          /** エラーメッセージ */
          message: string;
          /** エラーコード */
          code?: string;
        } & {
          /**
           * サーバー内部エラーが発生しました
           * @example "Internal server error"
           */
          message?: string;
        })
    >({
      path: `/news`,
      method: "POST",
      body: data,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * No description
   *
   * @tags News
   * @name GetNews
   * @summary Get News
   * @request GET:/news/{id}
   */
  getNews = (id: string, params: RequestParams = {}) =>
    this.request<
      GetNewsData,
      | ({
          /** エラーメッセージ */
          message: string;
          /** エラーコード */
          code?: string;
        } & {
          /**
           * リクエストが不正です
           * @example "Invalid request parameters"
           */
          message?: string;
        })
      | ({
          /** エラーメッセージ */
          message: string;
          /** エラーコード */
          code?: string;
        } & {
          /**
           * 認証が必要です
           * @example "Authentication required"
           */
          message?: string;
        })
      | ({
          /** エラーメッセージ */
          message: string;
          /** エラーコード */
          code?: string;
        } & {
          /**
           * アクセスが拒否されました
           * @example "Access denied"
           */
          message?: string;
        })
      | ({
          /** エラーメッセージ */
          message: string;
          /** エラーコード */
          code?: string;
        } & {
          /**
           * サーバー内部エラーが発生しました
           * @example "Internal server error"
           */
          message?: string;
        })
    >({
      path: `/news/${id}`,
      method: "GET",
      format: "json",
      ...params,
    });
  /**
   * No description
   *
   * @tags News
   * @name EditNews
   * @summary Edit News
   * @request PUT:/news/{id}
   */
  editNews = (id: string, data: EditNewsPayload, params: RequestParams = {}) =>
    this.request<
      EditNewsData,
      | ({
          /** エラーメッセージ */
          message: string;
          /** エラーコード */
          code?: string;
        } & {
          /**
           * リクエストが不正です
           * @example "Invalid request parameters"
           */
          message?: string;
        })
      | ({
          /** エラーメッセージ */
          message: string;
          /** エラーコード */
          code?: string;
        } & {
          /**
           * 認証が必要です
           * @example "Authentication required"
           */
          message?: string;
        })
      | ({
          /** エラーメッセージ */
          message: string;
          /** エラーコード */
          code?: string;
        } & {
          /**
           * アクセスが拒否されました
           * @example "Access denied"
           */
          message?: string;
        })
      | ({
          /** エラーメッセージ */
          message: string;
          /** エラーコード */
          code?: string;
        } & {
          /**
           * サーバー内部エラーが発生しました
           * @example "Internal server error"
           */
          message?: string;
        })
    >({
      path: `/news/${id}`,
      method: "PUT",
      body: data,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * No description
   *
   * @tags News
   * @name DeleteNews
   * @summary Delete News
   * @request DELETE:/news/{id}
   */
  deleteNews = (id: string, params: RequestParams = {}) =>
    this.request<
      DeleteNewsData,
      | ({
          /** エラーメッセージ */
          message: string;
          /** エラーコード */
          code?: string;
        } & {
          /**
           * リクエストが不正です
           * @example "Invalid request parameters"
           */
          message?: string;
        })
      | ({
          /** エラーメッセージ */
          message: string;
          /** エラーコード */
          code?: string;
        } & {
          /**
           * 認証が必要です
           * @example "Authentication required"
           */
          message?: string;
        })
      | ({
          /** エラーメッセージ */
          message: string;
          /** エラーコード */
          code?: string;
        } & {
          /**
           * アクセスが拒否されました
           * @example "Access denied"
           */
          message?: string;
        })
      | ({
          /** エラーメッセージ */
          message: string;
          /** エラーコード */
          code?: string;
        } & {
          /**
           * サーバー内部エラーが発生しました
           * @example "Internal server error"
           */
          message?: string;
        })
    >({
      path: `/news/${id}`,
      method: "DELETE",
      format: "json",
      ...params,
    });
}

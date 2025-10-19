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
  CreateManyUserData,
  CreateManyUserPayload,
  CreateUserData,
  CreateUserPayload,
  GetUserData,
} from "./data-contracts";
import { ContentType, HttpClient, RequestParams } from "./http-client";

export class Users<
  SecurityDataType = unknown,
> extends HttpClient<SecurityDataType> {
  /**
   * No description
   *
   * @tags Users
   * @name CreateUser
   * @summary Create user
   * @request POST:/users
   */
  createUser = (data: CreateUserPayload, params: RequestParams = {}) =>
    this.request<
      CreateUserData,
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
      path: `/users`,
      method: "POST",
      body: data,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * No description
   *
   * @tags Users
   * @name GetUser
   * @summary Get user
   * @request GET:/users/{id}
   */
  getUser = (id: string, params: RequestParams = {}) =>
    this.request<
      GetUserData,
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
      path: `/users/${id}`,
      method: "GET",
      format: "json",
      ...params,
    });
  /**
   * No description
   *
   * @tags Users
   * @name CreateManyUser
   * @summary Create many user
   * @request POST:/users/bulk
   */
  createManyUser = (data: CreateManyUserPayload, params: RequestParams = {}) =>
    this.request<
      CreateManyUserData,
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
      path: `/users/bulk`,
      method: "POST",
      body: data,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
}

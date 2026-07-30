import AxiosInstance from './axiosInstance';
import { ApiConstants } from './endpoints';

export interface ShareViaEmailRequest {
  userEmails: string[];
  subject: string;
  message: string;
  messageType: 'Invite' | 'Share' | string;
  redirectUrl?: string;
  redirectId?: string;
  shortUrl?: string;
  userId: number;
}

export interface ShareViaEmailResponse {
  success: boolean;
  message?: string;
  result?: any;
}

export const shareViaEmailApi = async (
  payload: ShareViaEmailRequest,
): Promise<ShareViaEmailResponse> => {
  const { data } = await AxiosInstance.post<ShareViaEmailResponse>(
    ApiConstants.shareAlbumOrMediaPath,
    payload,
  );
  return data;
};

/* ------------------------------------------------------------------ */
/*  Portfolio Albums / Media — list, view, create, like               */
/*  Ports Angular's ProfileService.{getUserAlbums, getAlbumsByUserId,  */
/*  getAlbumsByAlbumId, viewAlbum, viewMedia, likeAlbums, likeMedia,   */
/*  unlikeAlbums, unlikeMedia}. These endpoint constants already        */
/*  existed in endpoints.ts (userAlbumsPath, viewAlbumsPath, etc.) but  */
/*  nothing called them — both the "view your portfolio" tab AND the   */
/*  "create a project" dialog were previously UI-only with no real     */
/*  save/fetch (confirmed: create_album's onPublish/onSaveDraft were    */
/*  `console.log` placeholders). Both sides are wired for real here.   */
/* ------------------------------------------------------------------ */

export interface PortfolioMediaItem {
  id?: string | number;
  path: string;
  desc?: string;
  caption?: string;
  genres?: string[];
  itemType: 'image' | 'video' | 'audio' | 'document' | 'embedded';
  isCoverImage?: boolean;
  likes?: number;
  views?: number;
  [key: string]: unknown;
}

export interface PortfolioAlbum {
  albumId?: string | number;
  title: string;
  category?: string;
  description?: string;
  skills?: string[];
  tools?: string[];
  locationText?: string;
  location?: Record<string, unknown> | null;
  startDate?: string | null;
  endDate?: string | null;
  collaborators?: string[];
  media?: PortfolioMediaItem[];
  coverImage?: string;
  likes?: number;
  views?: number;
  isLiked?: boolean;
  status?: 'DRAFT' | 'PUBLISHED';
  createdAt?: string;
  [key: string]: unknown;
}

export interface PortfolioAlbumsResponse {
  success: boolean;
  message?: string;
  result: PortfolioAlbum[];
}

export interface PortfolioAlbumResponse {
  success: boolean;
  message?: string;
  result?: PortfolioAlbum;
}

export interface PortfolioMediaResponse {
  success: boolean;
  message?: string;
  result?: PortfolioMediaItem & { albumId?: string | number };
}

// Angular's default (no param) — the logged-in user's own albums.
export const getUserAlbumsApi = async (): Promise<PortfolioAlbumsResponse> => {
  const { data } = await AxiosInstance.get<PortfolioAlbumsResponse>(
    ApiConstants.userAlbumsPath,
  );
  return data;
};

// Angular's getAlbumsByUserId — someone else's published albums.
export const getAlbumsByUsernameApi = async (
  username: string,
): Promise<PortfolioAlbumsResponse> => {
  const { data } = await AxiosInstance.get<PortfolioAlbumsResponse>(
    `${ApiConstants.userAlbumsPath}/username/${username}`,
  );
  return data;
};

// Angular's getAlbumsByAlbumId — used to prefill the edit form.
export const getAlbumByIdApi = async (
  albumId: string | number,
): Promise<PortfolioAlbumResponse> => {
  const { data } = await AxiosInstance.get<PortfolioAlbumResponse>(
    `${ApiConstants.userAlbumsPath}/${albumId}`,
  );
  return data;
};

// Angular's viewAlbum — the real "open this album" call (increments view
// count server-side), used by the album detail page.
export const viewAlbumApi = async (
  albumId: string | number,
): Promise<PortfolioAlbumResponse> => {
  const { data } = await AxiosInstance.post<PortfolioAlbumResponse>(
    `${ApiConstants.viewAlbumsPath}${albumId}`,
  );
  return data;
};

// Angular's viewMedia — the "open this media item" call.
export const viewMediaApi = async (
  mediaId: string | number,
): Promise<PortfolioMediaResponse> => {
  const { data } = await AxiosInstance.post<PortfolioMediaResponse>(
    `${ApiConstants.viewMediaPath}${mediaId}`,
  );
  return data;
};

export interface CreateAlbumPayload {
  albumId?: string | number; // present when editing
  title: string;
  category: string;
  description?: string;
  skills: string[];
  tools?: string[];
  locationText?: string;
  location?: Record<string, unknown> | null;
  startDate?: string | null;
  endDate?: string | null;
  collaborators?: string[];
  media: { path: string; itemType: string; mediaType?: string }[];
  status: 'DRAFT' | 'PUBLISHED';
}

export const createAlbumApi = async (
  payload: CreateAlbumPayload,
): Promise<PortfolioAlbumResponse> => {
  const { data } = await AxiosInstance.post<PortfolioAlbumResponse>(
    ApiConstants.createNewAlbumsPath,
    payload,
  );
  return data;
};

export const likeAlbumApi = async (albumId: string | number): Promise<any> => {
  const { data } = await AxiosInstance.post(
    `${ApiConstants.likeAlbumsPath}${albumId}`,
  );
  return data;
};

export const unlikeAlbumApi = async (
  albumId: string | number,
): Promise<any> => {
  const { data } = await AxiosInstance.post(
    `${ApiConstants.unlikeAlbumsPath}${albumId}`,
  );
  return data;
};

export const likeMediaApi = async (mediaId: string | number): Promise<any> => {
  const { data } = await AxiosInstance.post(
    `${ApiConstants.likeMediaPath}${mediaId}`,
  );
  return data;
};

export const unlikeMediaApi = async (
  mediaId: string | number,
): Promise<any> => {
  const { data } = await AxiosInstance.post(
    `${ApiConstants.unlikeMediaPath}${mediaId}`,
  );
  return data;
};

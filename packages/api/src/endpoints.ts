import { API_DOMAIN, APP_DOMAIN, MESSAGE_DOMAIN, WS_DOMAIN } from './env';

export const API_DOMAIN_WITHOUT_API = API_DOMAIN.split('/')
  .filter((e) => e !== 'api')
  .join('/');

export const ApiConstants = {
  // home, users, auth
  getGlobalConstantPath: `${API_DOMAIN}home/commonconstants`,
  getUserProfilePath: `${API_DOMAIN}users/username`,
  signUpPath: `${API_DOMAIN}auth/signup`,
  oauthlogin: `${API_DOMAIN}auth/oauthlogin`,
  sendFeedback: `${API_DOMAIN}home/feedback`,

  confirmSignupPath: `${API_DOMAIN}auth/confirmsignup`,
  forgotPassword: `${API_DOMAIN}auth/sendOTP`,
  updatePassword: `${API_DOMAIN}auth/resetpassword`,
  expireToken: `${API_DOMAIN}users/logout`,
  confirmOtp: `${API_DOMAIN}auth/confirmOTP`,
  changeResetPassword: `${API_DOMAIN}users/resetpassword`,
  changePassword: `${API_DOMAIN}users/changepassword`,
  updateUserId: `${API_DOMAIN}users/updateUserName`,
  userVerified: `${API_DOMAIN}user/verified/`,

  loginPath: `${API_DOMAIN}auth/login`,
  updateUserProfilePath: `${API_DOMAIN}users/patch`,
  completeProfileSetup: `${API_DOMAIN}users/update`,
  findRedirectionDetails: `${API_DOMAIN}home/user/redirect`,
  uploadImage: `${API_DOMAIN}users/upload/file`,
  uploadPortfolioMedia: `${API_DOMAIN}users/media/add`,
  uploadMedia: `${API_DOMAIN}users/upload/media`,
  addMediaFinal: `${API_DOMAIN}portfolio`,
  getUserImage: `${API_DOMAIN}users/get/file?path=`,
  CheckUserId: `${API_DOMAIN}users/username/`,
  usersId: `${API_DOMAIN}users/`,
  getUserId: `${WS_DOMAIN}api/msg/contacts/user/`,
  getCollaboratorsUrl: `${API_DOMAIN}home/collaborator/users/`,
  getReferralsUrls: `${API_DOMAIN}campaign/referrals`,

  feedbackImagePath: `?path=feedback`,
  profileImagePath: `?path=profile&mediaType=profile`,
  profileCollabImage: `?path=profile&mediaType=collab`,
  profileCoverImage: `?path=profile&mediaType=cover`,
  portfolioImagesPath: `?path=users/portfolioImages`,
  albumMediaPath: `?path=Portfolio&mediaType=`,
  updateAlbumImagesPath: `${API_DOMAIN}portfolio/media`,
  deletePermanentAlbumMedia: `${API_DOMAIN}users/media/remove`,

  userAlbumsPath: `${API_DOMAIN}portfolio/album`,
  createNewAlbumsPath: `${API_DOMAIN}portfolio/album`,
  getRunwayFeed: `${API_DOMAIN}home/runwayfeed`,
  getSuggestionsPath: `${API_DOMAIN}home/suggestions`,
  viewAlbumsPath: `${API_DOMAIN}portfolio/album/view/`,
  likeAlbumsPath: `${API_DOMAIN}portfolio/album/like/`,
  likeMediaPath: `${API_DOMAIN}portfolio/media/like/`,
  viewMediaPath: `${API_DOMAIN}portfolio/media/view/`,
  unlikeAlbumsPath: `${API_DOMAIN}portfolio/album/unlike/`,
  unlikeMediaPath: `${API_DOMAIN}portfolio/media/unLike/`,
  shareAlbumOrMediaPath: `${API_DOMAIN}portfolio/album/shareviaemail`,

  connect: `${API_DOMAIN}home/connect`,
  suggestedTrendsetter: `${API_DOMAIN}home/user/trending`,
  userSubscribers: `${API_DOMAIN}home/subscriber`,
  userSubscription: `${API_DOMAIN}home/subscription`,
  userConnections: `${API_DOMAIN}home/connection`,
  blockUsers: `${API_DOMAIN}home/connection/blocked`,
  userGeoCodeLocation: `${API_DOMAIN}home/geocode`,
  userSubscriptions: `${API_DOMAIN}home/subscribedTo`,
  getRecommendation: `${API_DOMAIN}home/user/recommendation`,

  // Messenger
  websocketApi: `${WS_DOMAIN}api/msg/ws`,
  userContacts: `${MESSAGE_DOMAIN}api/msg/contacts/`,
  getMessagesHistoryApi: `${MESSAGE_DOMAIN}api/msg/commute/`,
  changeMessageStatus: `${WS_DOMAIN}api/msg/commute/message/status`,

  // Notifications
  getUserNotifications: `${MESSAGE_DOMAIN}api/msg/commute/notification/user/`,
  getNotificationById: `${WS_DOMAIN}api/msg/commute/notification/`,
  changeNotificationStatus: `${WS_DOMAIN}api/msg/commute/notification/status`,
  connectUser: `${API_DOMAIN}home/connect`,

  connectionStatus: `${API_DOMAIN}home/connection/`,
  subscriptionStatus: `${API_DOMAIN}home/subscription/`,
  getAllCountsAPI: `${API_DOMAIN}home/relationheader/`,
  getSearchedUsers: `${API_DOMAIN}home/search`,

  // Buckets
  bucket: `${API_DOMAIN}portfolio/bucket`,

  // Bookmark
  mediaBookamrk: `${API_DOMAIN}portfolio/bookmark/media/`,

  // Lookups
  getAllBussinessIndustries: `${API_DOMAIN}lookups/getByNames`,
  getAllLookups: `${API_DOMAIN}trends/app`,
  fetchGender: `${API_DOMAIN}lookups`,
  getAllTrendingFeeds: `${API_DOMAIN}home/user/trending`,

  // Username + user status
  checkUserNameAvailability: `${API_DOMAIN}users/checkUserName?username=`,
  userDeactivate: `${API_DOMAIN}users/user/deactivate`,

  // Castings
  saveProjectDetail: `${API_DOMAIN}casting/project/detail`,
  saveRoleDetails: `${API_DOMAIN}casting/roles/requirements`,
  saveAuditionDetails: `${API_DOMAIN}casting/audition`,
  saveSettings: `${API_DOMAIN}casting/setting`,
  getCastings: `${API_DOMAIN}casting/project/casting/`,
  getSettings: `${API_DOMAIN}casting/setting/status`,
  getCastingByFilter: `${API_DOMAIN}casting/search/casting`,
  getCastingByFilterForLanding: `${API_DOMAIN_WITHOUT_API}oauth2/casting-all`,
  getCastingApplicants: `${API_DOMAIN}casting/manage/applicants`,
  saveCastingAction: `${API_DOMAIN}casting/action`,
  getCastingStats: `${API_DOMAIN}casting/stats/`,
  removeAudition: `${API_DOMAIN}casting/audition/remove`,
  removeRoles: `${API_DOMAIN}casting/role/remove`,
  getCastingDetails: `${API_DOMAIN}casting/`,
  getCastingDetailsForOpenUser: `${API_DOMAIN_WITHOUT_API}oauth2/casting/`,
  updateCastingStatus: `${API_DOMAIN}casting/status/update`,

  // Business portal
  saveBusinessInfo: `${API_DOMAIN}business/complete/profile`,
  deleteBusinessInfo: `${API_DOMAIN}business/profile`,
  saveContact: `${API_DOMAIN}business/message/contact`,
  businessConnection: `${API_DOMAIN}business/user/connection/status`,
  getAllBusinessInfo: `${API_DOMAIN}business/info/all/`,
  getBusinessInfo: `${API_DOMAIN}business/complete/profile/`,
  getAllEvents: `${API_DOMAIN_WITHOUT_API}oauth2/events/search`,
  getEventsById: `${API_DOMAIN_WITHOUT_API}oauth2/events/`,
  sendEventBooked: `${API_DOMAIN}events/booked`,

  // Jobs
  saveJob: `${API_DOMAIN}job/save`,
  getAssociatesData: `${API_DOMAIN}business/user/associates/`,
  getJobDetailsApiData: `${API_DOMAIN}job/detail/`,
  getJobAppliedApiData: `${API_DOMAIN}job/applied/`,
  searchJob: `${API_DOMAIN}job/search`,
  jobStateSave: `${API_DOMAIN}job/stat/save`,
  jobStateDelete: `${API_DOMAIN}job/stat/delete`,
  deleteJob: `${API_DOMAIN}job/remove/`,
  activateJob: `${API_DOMAIN}job/activate/`,
  deActivateJob: `${API_DOMAIN}job/deactivate/`,
  getJobsAllApiData: `${API_DOMAIN_WITHOUT_API}oauth2/jobs-all`,

  // Home
  popularProjects: `${API_DOMAIN}home/popular/projects`,
  allSubscribedUsers: `${API_DOMAIN}home/allsubscriptions`,
  subscriptionRecommendation: `${API_DOMAIN}home/user/recommendation/subscription`,

  // User Activity + OTP
  saveUserActivity: `${API_DOMAIN}auth/saveUserActivity`,
  getUserActivity: `${API_DOMAIN}auth/getUserActivity`,
  sendOTP: `${API_DOMAIN}user/verified/sendOTP`,
  verifyOTP: `${API_DOMAIN}user/verified/verifyOTP`,

  // App version
  getAppVersion: `${API_DOMAIN}version/WEB`,

  // OAuth
  checkAuth: `${API_DOMAIN}home/authToken`,
  googleOauthRedirect: `${APP_DOMAIN}home`,
  logoutUser: `${API_DOMAIN}home/logout`,

  // Portfolio / media
  updateAlbumMedias: `${API_DOMAIN}portfolio/media/add`,
  onboardDetails: `${API_DOMAIN}campaign/save/user`,
  featuredHome: `${API_DOMAIN_WITHOUT_API}oauth2/featured-home`,
  savedItems: `${API_DOMAIN}portfolio/saved-item`,

  // Tokens / events
  refreshToken: `${API_DOMAIN}auth/refresh/token`,
  saveEventLogin: `${API_DOMAIN_WITHOUT_API}oauth2/events/book`,
  saveEventData: `${API_DOMAIN}events/add`,
  publishEventData: `${API_DOMAIN}events/publish`,
  getEventsDataId: `${API_DOMAIN}events/id`,
  searchEvents: `${API_DOMAIN}events/`,
  deleteEvent: `${API_DOMAIN}events/`,
  fetchBookingDetails: `${API_DOMAIN}events/booking/add`,
  addEventInfo: `${API_DOMAIN}events/add/INFO`,
  addEventDetails: `${API_DOMAIN}events/add/DETAILS`,
  applyPromoCode: `${API_DOMAIN}events/add/PROMO_CODE`,
  addTicketDetails: `${API_DOMAIN}events/add/TICKETS`,
  eventBookingCheckout: `${API_DOMAIN}events/booking/checkout`,
  placeOrder: `${API_DOMAIN}order/place`,
  myTickets: `${API_DOMAIN}events/booked/tickets`,
  cancelTickets: `${API_DOMAIN}events/cancel/`,

  // Subscription / orders
  subscription: `${API_DOMAIN}subscription`,
  subscription_oauth2: `${API_DOMAIN_WITHOUT_API}oauth2/subscription-all`,
  orderStatus: `${API_DOMAIN}order/status`,
  applyDiscountCouponCampaign: `${API_DOMAIN}order/discount/apply`,
  getPromoCode: `${API_DOMAIN}order/promo/`,
  campaignDetails: `${API_DOMAIN}campaigndetails`,
  stripeData: `${API_DOMAIN}stripedata`,

  // Collaborations
  collaboration: `${API_DOMAIN}collaboration`,
} as const;

export type ApiConstantKey = keyof typeof ApiConstants;

import AxiosInstance from './axiosInstance';
import { ApiConstants } from './endpoints';

export const getCastingByFilterForLanding = async () => {
  const { data } = await AxiosInstance.post(
    `${ApiConstants.getCastingByFilterForLanding}?pageSize=10&pageNo=1`,
    {
      startAge: 0,
      endAge: 100,
      gender: null,
      productionTypes: [],
      remoteOpportunity: null,
      location: [],
      roleSkillsGenres: [],
      professionalRoles: null,
      dateSorting: 'LATEST_DATE_FIRST',
      castingHeaderFilter: 'LANDING_PAGE',
      unionMembershipStatus: null,
      compensationType: null,
    },
  );
  return data;
};

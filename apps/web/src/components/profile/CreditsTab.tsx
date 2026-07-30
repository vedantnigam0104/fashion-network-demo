import { usePatchUserProfile } from '@shared/query';
import {
  AwardUtils,
  CreditUtils,
  EmploymentUtils,
} from '@shared/ui/constants/global-const';
import CustomCard, {
  CardBody as CustomCardBody,
} from '@shared/ui/CustomCard/CustomCard';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@shared/ui/DropdownMenu/dropdown-menu';
import IconButton from '@shared/ui/IconButton/IconButton';
import { Pencil, Plus } from 'lucide-react';
import { useCallback, useMemo, useState } from 'react';
import AddAwardsDialog from './awards/AddAwardsDialog';
import AwardItem from './awards/AwardItem';
import AddCertificationDialog from './certification/AddCertificationDialog';
import CertificationItem from './certification/CertificationItem';
import AddCopyrightPatentDialog from './copyrightDialog/AddCopyrightPatentDialog';
import CopyrightPatentItem from './copyrights/CopyrightPatentItem';
import AddCreditDialog from './credits/AddCreditDialog';
import ProjectItem from './credits/ProjectItem';
import AddEducationDialog from './education/AddEducationDialog';
import EducationItem from './education/EducationItem';
import AddEmploymentDialog from './employment/AddEmploymentDialog';
import EmploymentItem from './employment/EmploymentItem';
import AddExhibitionDialog from './exhibitions/AddExhibitionDialog';
import ExhibitionItem from './exhibitions/ExhibitionItem';
import AddLicenseDialog from './license/AddLicenseDialog';
import LicenseItem from './license/LicenseItem';
import AddTrainingDialog from './training/AddTrainingDialog';
import TrainingItem from './training/TrainingItem';

interface Credit {
  role?: string;
  startDate?: { startYear?: string; startMonth?: string };
  endDate?: { startYear?: string; startMonth?: string };
  present?: boolean;
  projectUrl?: string;
  description?: string;
  projectName?: string;
  associatedWith?: string | number;
  productionType?: number | string;
  productionCompany?: string;
}

interface Employment {
  professionalTitle?: string;
  companyBusinessBrand?: string;
  employmentCategory?: number | string;
  location?: string;
  startDate?: { startYear?: string; startMonth?: string };
  endDate?: { startYear?: string; startMonth?: string };
  present?: boolean;
  roleDescription?: string;
}

interface Education {
  schoolUniversity?: string;
  degree?: string;
  areaOfStudy?: string;
  location?: string;
  startDate?: { startYear?: string; startMonth?: string };
  endDate?: { startYear?: string; startMonth?: string };
  present?: boolean;
  description?: string;
}

interface Training {
  schoolUniversityInstitute?: string;
  course?: string;
  location?: string;
  startDate?: { startYear?: string; startMonth?: string };
  endDate?: { startYear?: string; startMonth?: string };
  present?: boolean;
  trainerInstructor?: string;
}

interface Certification {
  certificate?: string;
  providerOrganization?: string;
  issueDate?: { startYear?: string; startMonth?: string };
  expirationDate?: { startYear?: string; startMonth?: string };
  neverExpire?: boolean;
  certificateID?: string;
  url?: string;
}

interface License {
  license?: string;
  issuingOrganization?: string;
  issueDate?: { startYear?: string; startMonth?: string };
  expirationDate?: { startYear?: string; startMonth?: string };
  neverExpire?: boolean;
  licenseID?: string;
  url?: string;
}

interface Award {
  result?: number | string;
  issueDate?: { startYear?: string; startMonth?: string };
  awardIssuer?: string;
  titleCategory?: string;
  associatedWorkCredit?: string | number;
}

interface Exhibition {
  title?: string;
  endDate?: { day?: string; month?: string; year?: string };
  location?: string;
}

interface CopyrightPatent {
  title?: string;
  typeOfRights?: string;
  regOffice?: string;
  appId?: string;
  coOwner?: string | { addCredit?: string[] };
  pending?: boolean;
  filingDate?: {
    day?: string;
    month?: string;
    year?: string;
  };
  issueDate?: {
    day?: string;
    month?: string;
    year?: string;
  };
}

interface CreditsTabProps {
  credits?: Credit[];
  employment?: Employment[];
  education?: Education[];
  training?: Training[];
  certification?: Certification[];
  license?: License[];
  awardsNominations?: Award[];
  exhibitions?: Exhibition[];
  copyrightsPatent?: CopyrightPatent[];
  isLoading?: boolean;
  userName: string; // Add userName for API calls
  isPublicView?: boolean; // Add isPublicView prop
  isSelfViewing?: boolean;
}

const CreditsTab = ({
  credits = [],
  employment = [],
  education = [],
  training = [],
  certification = [],
  license = [],
  awardsNominations: awardsNominationsProp = [],
  exhibitions: exhibitionsProp = [],
  copyrightsPatent: copyrightsPatentsProp = [],
  isLoading = false,
  userName,
  isPublicView = false,
  isSelfViewing = false,
}: CreditsTabProps) => {
  const [isAddCreditDialogOpen, setIsAddCreditDialogOpen] = useState(false);
  const [editingCredit, setEditingCredit] = useState<{
    index: number;
    data: any;
  } | null>(null);

  // State for Employment
  const [isAddEmploymentDialogOpen, setIsAddEmploymentDialogOpen] =
    useState(false);
  const [editingEmployment, setEditingEmployment] = useState<{
    index: number;
    data: any;
  } | null>(null);

  // State for Education
  const [isAddEducationDialogOpen, setIsAddEducationDialogOpen] =
    useState(false);
  const [editingEducation, setEditingEducation] = useState<{
    index: number;
    data: any;
  } | null>(null);

  // State for Training
  const [isAddTrainingDialogOpen, setIsAddTrainingDialogOpen] = useState(false);
  const [editingTraining, setEditingTraining] = useState<{
    index: number;
    data: any;
  } | null>(null);

  // State for Certification
  const [isAddCertificationDialogOpen, setIsAddCertificationDialogOpen] =
    useState(false);
  const [editingCertification, setEditingCertification] = useState<{
    index: number;
    data: any;
  } | null>(null);

  // State for License
  const [isAddLicenseDialogOpen, setIsAddLicenseDialogOpen] = useState(false);
  const [editingLicense, setEditingLicense] = useState<{
    index: number;
    data: any;
  } | null>(null);

  // State for Awards & Nominations
  const [isAddAwardsDialogOpen, setIsAddAwardsDialogOpen] = useState(false);
  const [editingAwards, setEditingAwards] = useState<{
    index: number;
    data: any;
  } | null>(null);

  const [isAddExhibitionDialogOpen, setIsAddExhibitionDialogOpen] =
    useState(false);
  const [editingExhibition, setEditingExhibition] = useState<{
    index: number;
    data: any;
  } | null>(null);

  const [isAddCopyrightDialogOpen, setIsAddCopyrightDialogOpen] =
    useState(false);
  const [editingCopyright, setEditingCopyright] = useState<{
    index: number;
    data: any;
  } | null>(null);

  // State for Education & Employment dropdown dialogs
  const [activeDialog, setActiveDialog] = useState<string | null>(null);

  // API hook for patching user profile
  const patchUserProfile = usePatchUserProfile(userName);

  // Helper function to convert month number to name
  const getMonthName = (monthNumber: string | number) => {
    const months = [
      '',
      'January',
      'February',
      'March',
      'April',
      'May',
      'June',
      'July',
      'August',
      'September',
      'October',
      'November',
      'December',
    ];
    const monthNum =
      typeof monthNumber === 'string' ? parseInt(monthNumber) : monthNumber;
    return months[monthNum] || '';
  };

  // Helper function to convert zero-padded day to single digit for form display
  const getDayForForm = (day: string | undefined) => {
    if (!day || day === '') return 'DD';
    // Convert "03" to "3", "01" to "1", etc.
    const dayNum = parseInt(day);
    return dayNum > 0 ? dayNum.toString() : 'DD';
  };

  // Helper function to convert day from form to zero-padded format for API
  const getDayForAPI = (day: string) => {
    if (!day || day === 'DD') return '';
    // Convert "3" to "03", "1" to "01", etc.
    const dayNum = parseInt(day);
    return dayNum > 0 ? dayNum.toString().padStart(2, '0') : '';
  };

  // Transform API data to match ProjectItem expected format
  const transformedCredits = credits.map((credit: Credit, index: number) => {
    return {
      id: index.toString(), // Use index as ID since API doesn't provide one
      role: credit.role || '',
      projectName: credit.projectName || '',
      startMonth: getMonthName(credit.startDate?.startMonth || ''),
      startYear: credit.startDate?.startYear,
      endMonth: credit.present
        ? ''
        : getMonthName(credit.endDate?.startMonth || ''),
      endYear: credit.present ? '' : credit.endDate?.startYear,
      currentlyWorking: credit.present || false,
      projectUrl: credit.projectUrl || '',
      description: credit.description || '',
    };
  });

  const handleAddCredit = async (values: any) => {
    try {
      // Transform form values back to API format
      const newCredit = {
        productionType:
          CreditUtils.getProductionTypeId(values.productionType) || 0,
        projectName: values.projectName,
        role: values.role,
        productionCompany: values.productionCompany,
        present: values.currentlyWorking,
        associatedWith:
          CreditUtils.getAssociatedWithId(values.associatedWith) || 0,
        projectUrl: values.projectUrl || '',
        description: values.description || '',
        startDate: {
          startMonth: getMonthNumber(values.startMonth).toString(),
          startYear: values.startYear,
        },
        endDate: values.currentlyWorking
          ? {}
          : {
              startMonth: getMonthNumber(values.endMonth).toString(),
              startYear: values.endYear,
            },
      };

      // Add to existing credits array
      const updatedCredits = [...credits, newCredit];

      // Patch API call
      await patchUserProfile.mutateAsync([
        {
          op: 'replace',
          path: '/profileData/credits',
          value: updatedCredits,
        },
      ]);

      setIsAddCreditDialogOpen(false);
    } catch (error) {
      console.error('Error adding credit:', error);
    }
  };

  const handleEditCredit = async (values: any) => {
    if (!editingCredit) return;

    try {
      // Transform form values back to API format
      const updatedCredit = {
        productionType:
          CreditUtils.getProductionTypeId(values.productionType) || 0,
        projectName: values.projectName,
        role: values.role,
        productionCompany: values.productionCompany,
        present: values.currentlyWorking,
        associatedWith:
          CreditUtils.getAssociatedWithId(values.associatedWith) || 0,
        projectUrl: values.projectUrl || '',
        description: values.description || '',
        startDate: {
          startMonth: getMonthNumber(values.startMonth).toString(),
          startYear: values.startYear,
        },
        endDate: values.currentlyWorking
          ? {}
          : {
              startMonth: getMonthNumber(values.endMonth).toString(),
              startYear: values.endYear,
            },
      };

      // Update the specific credit in the array
      const updatedCredits = [...credits];
      updatedCredits[editingCredit.index] = updatedCredit;

      // Patch API call
      await patchUserProfile.mutateAsync([
        {
          op: 'replace',
          path: '/profileData/credits',
          value: updatedCredits,
        },
      ]);

      setEditingCredit(null);
    } catch (error) {
      console.error('Error updating credit:', error);
    }
  };

  const handleDeleteCredit = async () => {
    if (!editingCredit) return;

    try {
      // Remove the credit from the array
      const updatedCredits = credits.filter(
        (_, index) => index !== editingCredit.index,
      );

      // Patch API call
      await patchUserProfile.mutateAsync([
        {
          op: 'replace',
          path: '/profileData/credits',
          value: updatedCredits,
        },
      ]);

      setEditingCredit(null);
    } catch (error) {
      console.error('Error deleting credit:', error);
    }
  };

  // Helper function to convert month name to number
  const getMonthNumber = (monthName: string): number => {
    const months = [
      '',
      'January',
      'February',
      'March',
      'April',
      'May',
      'June',
      'July',
      'August',
      'September',
      'October',
      'November',
      'December',
    ];
    const index = months.indexOf(monthName);
    return index > 0 ? index : 1; // Default to January if not found
  };

  // Employment handlers
  const handleAddEmployment = async (values: any) => {
    try {
      // Transform form values to API format
      const newEmployment = {
        professionalTitle: values.professionalTitle,
        companyBusinessBrand: values.companyBusinessBrand,
        employmentCategory:
          EmploymentUtils.getEmploymentCategoryId(values.employmentCategory) ||
          0,
        location: values.location || '',
        present: values.currentlyWorking,
        roleDescription: values.roleDescription || '',
        startDate: {
          startMonth: getMonthNumber(values.startMonth).toString(),
          startYear: values.startYear,
        },
        endDate: values.currentlyWorking
          ? {}
          : {
              startMonth: getMonthNumber(values.endMonth).toString(),
              startYear: values.endYear,
            },
      };

      // Add to existing employment array
      const updatedEmployment = [...employment, newEmployment];

      // Patch API call
      await patchUserProfile.mutateAsync([
        {
          op: 'replace',
          path: '/profileData/employment',
          value: updatedEmployment,
        },
      ]);

      setIsAddEmploymentDialogOpen(false);
    } catch (error) {
      console.error('Error adding employment:', error);
    }
  };

  const handleEditEmployment = async (values: any) => {
    if (!editingEmployment) return;

    try {
      // Transform form values to API format
      const updatedEmploymentItem = {
        professionalTitle: values.professionalTitle,
        companyBusinessBrand: values.companyBusinessBrand,
        employmentCategory:
          EmploymentUtils.getEmploymentCategoryId(values.employmentCategory) ||
          0,
        location: values.location || '',
        present: values.currentlyWorking,
        roleDescription: values.roleDescription || '',
        startDate: {
          startMonth: getMonthNumber(values.startMonth).toString(),
          startYear: values.startYear,
        },
        endDate: values.currentlyWorking
          ? {}
          : {
              startMonth: getMonthNumber(values.endMonth).toString(),
              startYear: values.endYear,
            },
      };

      // Update the specific employment in the array
      const updatedEmployment = [...employment];
      updatedEmployment[editingEmployment.index] = updatedEmploymentItem;

      // Patch API call
      await patchUserProfile.mutateAsync([
        {
          op: 'replace',
          path: '/profileData/employment',
          value: updatedEmployment,
        },
      ]);

      setEditingEmployment(null);
    } catch (error) {
      console.error('Error updating employment:', error);
    }
  };

  const handleDeleteEmployment = async () => {
    if (!editingEmployment) return;

    try {
      // Remove the employment from the array
      const updatedEmployment = employment.filter(
        (_, index) => index !== editingEmployment.index,
      );

      // Patch API call
      await patchUserProfile.mutateAsync([
        {
          op: 'replace',
          path: '/profileData/employment',
          value: updatedEmployment,
        },
      ]);

      setEditingEmployment(null);
    } catch (error) {
      console.error('Error deleting employment:', error);
    }
  };

  // Education handlers
  const handleAddEducation = async (values: any) => {
    try {
      // Transform form values to API format
      const newEducation = {
        schoolUniversity: values.schoolUniversity,
        degree: values.degree,
        areaOfStudy: values.areaOfStudy || '',
        location: values.location || '',
        present: values.currentlyStudent,
        description: values.description || '',
        startDate: {
          startMonth: getMonthNumber(values.startMonth).toString(),
          startYear: values.startYear,
        },
        endDate: values.currentlyStudent
          ? {}
          : {
              startMonth: getMonthNumber(values.endMonth).toString(),
              startYear: values.endYear,
            },
      };

      // Add to existing education array
      const updatedEducation = [...education, newEducation];

      // Patch API call
      await patchUserProfile.mutateAsync([
        {
          op: 'replace',
          path: '/profileData/education',
          value: updatedEducation,
        },
      ]);

      setIsAddEducationDialogOpen(false);
    } catch (error) {
      console.error('Error adding education:', error);
    }
  };

  const handleEditEducation = async (values: any) => {
    if (!editingEducation) return;

    try {
      // Transform form values to API format
      const updatedEducationItem = {
        schoolUniversity: values.schoolUniversity,
        degree: values.degree,
        areaOfStudy: values.areaOfStudy || '',
        location: values.location || '',
        present: values.currentlyStudent,
        description: values.description || '',
        startDate: {
          startMonth: getMonthNumber(values.startMonth).toString(),
          startYear: values.startYear,
        },
        endDate: values.currentlyStudent
          ? {}
          : {
              startMonth: getMonthNumber(values.endMonth).toString(),
              startYear: values.endYear,
            },
      };

      // Update the specific education in the array
      const updatedEducation = [...education];
      updatedEducation[editingEducation.index] = updatedEducationItem;

      // Patch API call
      await patchUserProfile.mutateAsync([
        {
          op: 'replace',
          path: '/profileData/education',
          value: updatedEducation,
        },
      ]);

      setEditingEducation(null);
    } catch (error) {
      console.error('Error updating education:', error);
    }
  };

  const handleDeleteEducation = async () => {
    if (!editingEducation) return;

    try {
      // Remove the education from the array
      const updatedEducation = education.filter(
        (_, index) => index !== editingEducation.index,
      );

      // Patch API call
      await patchUserProfile.mutateAsync([
        {
          op: 'replace',
          path: '/profileData/education',
          value: updatedEducation,
        },
      ]);

      setEditingEducation(null);
    } catch (error) {
      console.error('Error deleting education:', error);
    }
  };

  // Training handlers
  const handleAddTraining = async (values: any) => {
    try {
      // Transform form values to API format
      const newTraining = {
        schoolUniversityInstitute: values.schoolUniversityInstitute,
        course: values.course,
        location: values.location || '',
        present: values.currentlyPursuing,
        trainerInstructor: values.trainerInstructor || '',
        startDate: {
          startMonth: getMonthNumber(values.startMonth).toString(),
          startYear: values.startYear,
        },
        endDate: values.currentlyPursuing
          ? {}
          : {
              startMonth: getMonthNumber(values.endMonth).toString(),
              startYear: values.endYear,
            },
      };

      // Add to existing training array
      const updatedTraining = [...training, newTraining];

      // Patch API call
      await patchUserProfile.mutateAsync([
        {
          op: 'replace',
          path: '/profileData/trainingCourses',
          value: updatedTraining,
        },
      ]);

      setIsAddTrainingDialogOpen(false);
    } catch (error) {
      console.error('Error adding training:', error);
    }
  };

  const handleEditTraining = async (values: any) => {
    if (!editingTraining) return;

    try {
      // Transform form values to API format
      const updatedTrainingItem = {
        schoolUniversityInstitute: values.schoolUniversityInstitute,
        course: values.course,
        location: values.location || '',
        present: values.currentlyPursuing,
        trainerInstructor: values.trainerInstructor || '',
        startDate: {
          startMonth: getMonthNumber(values.startMonth).toString(),
          startYear: values.startYear,
        },
        endDate: values.currentlyPursuing
          ? {}
          : {
              startMonth: getMonthNumber(values.endMonth).toString(),
              startYear: values.endYear,
            },
      };

      // Update the specific training in the array
      const updatedTraining = [...training];
      updatedTraining[editingTraining.index] = updatedTrainingItem;

      // Patch API call
      await patchUserProfile.mutateAsync([
        {
          op: 'replace',
          path: '/profileData/trainingCourses',
          value: updatedTraining,
        },
      ]);

      setEditingTraining(null);
    } catch (error) {
      console.error('Error updating training:', error);
    }
  };

  const handleDeleteTraining = async () => {
    if (!editingTraining) return;

    try {
      // Remove the training from the array
      const updatedTraining = training.filter(
        (_, index) => index !== editingTraining.index,
      );

      // Patch API call
      await patchUserProfile.mutateAsync([
        {
          op: 'replace',
          path: '/profileData/trainingCourses',
          value: updatedTraining,
        },
      ]);

      setEditingTraining(null);
    } catch (error) {
      console.error('Error deleting training:', error);
    }
  };

  // Certification handlers
  const handleAddCertification = async (values: any) => {
    try {
      // Transform form values to API format
      const newCertification = {
        certificate: values.certificate,
        providerOrganization: values.providerOrganization,
        neverExpire: values.neverExpire,
        certificateID: values.certificateID || '',
        url: values.url || '',
        issueDate: {
          startMonth: getMonthNumber(values.issueMonth).toString(),
          startYear: values.issueYear,
        },
        expirationDate: values.neverExpire
          ? {}
          : {
              startMonth: getMonthNumber(values.expirationMonth).toString(),
              startYear: values.expirationYear,
            },
      };

      // Add to existing certification array
      const updatedCertification = [...certification, newCertification];

      // Patch API call
      await patchUserProfile.mutateAsync([
        {
          op: 'replace',
          path: '/profileData/certification',
          value: updatedCertification,
        },
      ]);

      setIsAddCertificationDialogOpen(false);
    } catch (error) {
      console.error('Error adding certification:', error);
    }
  };

  const handleEditCertification = async (values: any) => {
    if (!editingCertification) return;

    try {
      // Transform form values to API format
      const updatedCertificationItem = {
        certificate: values.certificate,
        providerOrganization: values.providerOrganization,
        neverExpire: values.neverExpire,
        certificateID: values.certificateID || '',
        url: values.url || '',
        issueDate: {
          startMonth: getMonthNumber(values.issueMonth).toString(),
          startYear: values.issueYear,
        },
        expirationDate: values.neverExpire
          ? {}
          : {
              startMonth: getMonthNumber(values.expirationMonth).toString(),
              startYear: values.expirationYear,
            },
      };

      // Update the specific certification in the array
      const updatedCertification = [...certification];
      updatedCertification[editingCertification.index] =
        updatedCertificationItem;

      // Patch API call
      await patchUserProfile.mutateAsync([
        {
          op: 'replace',
          path: '/profileData/certification',
          value: updatedCertification,
        },
      ]);

      setEditingCertification(null);
    } catch (error) {
      console.error('Error updating certification:', error);
    }
  };

  const handleDeleteCertification = async () => {
    if (!editingCertification) return;

    try {
      // Remove the certification from the array
      const updatedCertification = certification.filter(
        (_, index) => index !== editingCertification.index,
      );

      // Patch API call
      await patchUserProfile.mutateAsync([
        {
          op: 'replace',
          path: '/profileData/certification',
          value: updatedCertification,
        },
      ]);

      setEditingCertification(null);
    } catch (error) {
      console.error('Error deleting certification:', error);
    }
  };

  // License handlers
  const handleAddLicense = async (values: any) => {
    try {
      // Transform form values to API format
      const newLicense = {
        license: values.license,
        issuingOrganization: values.issuingOrganization,
        neverExpire: values.neverExpire,
        licenseID: values.licenseID || '',
        url: values.url || '',
        issueDate: {
          startMonth: getMonthNumber(values.issueMonth).toString(),
          startYear: values.issueYear,
        },
        expirationDate: values.neverExpire
          ? {}
          : {
              startMonth: getMonthNumber(values.expirationMonth).toString(),
              startYear: values.expirationYear,
            },
      };

      // Add to existing license array
      const updatedLicense = [...license, newLicense];

      // Patch API call
      await patchUserProfile.mutateAsync([
        {
          op: 'replace',
          path: '/profileData/license',
          value: updatedLicense,
        },
      ]);

      setIsAddLicenseDialogOpen(false);
    } catch (error) {
      console.error('Error adding license:', error);
    }
  };

  const handleEditLicense = async (values: any) => {
    if (!editingLicense) return;

    try {
      // Transform form values to API format
      const updatedLicenseItem = {
        license: values.license,
        issuingOrganization: values.issuingOrganization,
        neverExpire: values.neverExpire,
        licenseID: values.licenseID || '',
        url: values.url || '',
        issueDate: {
          startMonth: getMonthNumber(values.issueMonth).toString(),
          startYear: values.issueYear,
        },
        expirationDate: values.neverExpire
          ? {}
          : {
              startMonth: getMonthNumber(values.expirationMonth).toString(),
              startYear: values.expirationYear,
            },
      };

      // Update the specific license in the array
      const updatedLicense = [...license];
      updatedLicense[editingLicense.index] = updatedLicenseItem;

      // Patch API call
      await patchUserProfile.mutateAsync([
        {
          op: 'replace',
          path: '/profileData/license',
          value: updatedLicense,
        },
      ]);

      setEditingLicense(null);
    } catch (error) {
      console.error('Error updating license:', error);
    }
  };

  const handleDeleteLicense = async () => {
    if (!editingLicense) return;

    try {
      // Remove the license from the array
      const updatedLicense = license.filter(
        (_, index) => index !== editingLicense.index,
      );

      // Patch API call
      await patchUserProfile.mutateAsync([
        {
          op: 'replace',
          path: '/profileData/license',
          value: updatedLicense,
        },
      ]);

      setEditingLicense(null);
    } catch (error) {
      console.error('Error deleting license:', error);
    }
  };

  // Awards & Nominations handlers
  const handleAddAwards = async (values: any) => {
    try {
      // Transform form values to API format
      const newAward = {
        titleCategory: values.titleCategory,
        awardIssuer: values.awardIssuer,
        result: AwardUtils.getResultId(values.result) || 0,
        associatedWorkCredit: values.associatedWorkCredit || '0',
        issueDate: {
          startMonth: getMonthNumber(values.issueMonth).toString(),
          startYear: values.issueYear,
        },
      };

      // Add to existing awards array
      const updatedAwards = [...awardsNominationsProp, newAward];

      // Patch API call
      await patchUserProfile.mutateAsync([
        {
          op: 'replace',
          path: '/profileData/awardsNominations',
          value: updatedAwards,
        },
      ]);

      setIsAddAwardsDialogOpen(false);
    } catch (error) {
      console.error('Error adding award:', error);
    }
  };

  const handleEditAwards = async (values: any) => {
    if (!editingAwards) return;

    try {
      // Transform form values to API format
      const updatedAward = {
        titleCategory: values.titleCategory,
        awardIssuer: values.awardIssuer,
        result: AwardUtils.getResultId(values.result) || 0,
        associatedWorkCredit: values.associatedWorkCredit || '0',
        issueDate: {
          startMonth: getMonthNumber(values.issueMonth).toString(),
          startYear: values.issueYear,
        },
      };

      // Update the specific award in the array
      const updatedAwards = [...awardsNominationsProp];
      updatedAwards[editingAwards.index] = updatedAward;

      // Patch API call
      await patchUserProfile.mutateAsync([
        {
          op: 'replace',
          path: '/profileData/awardsNominations',
          value: updatedAwards,
        },
      ]);

      setIsAddAwardsDialogOpen(false);
      setEditingAwards(null);
    } catch (error) {
      console.error('Error updating award:', error);
    }
  };

  const handleDeleteAwards = async () => {
    if (!editingAwards) return;

    try {
      // Remove the award from the array
      const updatedAwards = awardsNominationsProp.filter(
        (_, index) => index !== editingAwards.index,
      );

      // Patch API call
      await patchUserProfile.mutateAsync([
        {
          op: 'replace',
          path: '/profileData/awardsNominations',
          value: updatedAwards,
        },
      ]);

      setIsAddAwardsDialogOpen(false);
      setEditingAwards(null);
    } catch (error) {
      console.error('Error deleting award:', error);
    }
  };

  // Exhibition handlers
  const handleAddExhibition = async (values: any) => {
    try {
      // Transform form values to match the API format
      const newExhibition = {
        title: values.title,
        endDate: {
          day: values.endDay === 'DD' ? '' : values.endDay,
          month:
            values.endMonth === 'MM'
              ? ''
              : getMonthNumber(values.endMonth).toString(),
          year: values.endYear === 'YYYY' ? '' : values.endYear,
        },
        location: values.location || '',
      };

      // Add to existing exhibitions array
      const updatedExhibitions = [...exhibitionsProp, newExhibition];

      // Patch API call
      await patchUserProfile.mutateAsync([
        {
          op: 'replace',
          path: '/profileData/exhibitions',
          value: updatedExhibitions,
        },
      ]);

      setIsAddExhibitionDialogOpen(false);
    } catch (error) {
      console.error('Error adding exhibition:', error);
    }
  };

  const handleEditExhibition = async (values: any) => {
    if (!editingExhibition) return;

    try {
      // Transform form values to match the API format
      const updatedExhibition = {
        title: values.title,
        endDate: {
          day: values.endDay === 'DD' ? '' : values.endDay,
          month:
            values.endMonth === 'MM'
              ? ''
              : getMonthNumber(values.endMonth).toString(),
          year: values.endYear === 'YYYY' ? '' : values.endYear,
        },
        location: values.location || '',
      };

      const updatedExhibitions = [...exhibitionsProp];
      updatedExhibitions[editingExhibition.index] = updatedExhibition;

      // Patch API call
      await patchUserProfile.mutateAsync([
        {
          op: 'replace',
          path: '/profileData/exhibitions',
          value: updatedExhibitions,
        },
      ]);

      setIsAddExhibitionDialogOpen(false);
      setEditingExhibition(null);
    } catch (error) {
      console.error('Error editing exhibition:', error);
    }
  };

  const handleDeleteExhibition = async () => {
    if (!editingExhibition) return;

    try {
      const updatedExhibitions = exhibitionsProp.filter(
        (_, index) => index !== editingExhibition.index,
      );

      // Patch API call
      await patchUserProfile.mutateAsync([
        {
          op: 'replace',
          path: '/profileData/exhibitions',
          value: updatedExhibitions,
        },
      ]);

      setIsAddExhibitionDialogOpen(false);
      setEditingExhibition(null);
    } catch (error) {
      console.error('Error deleting exhibition:', error);
    }
  };

  // Copyright & Patent handlers
  const handleAddCopyright = async (values: any) => {
    try {
      // Transform form values to match the API format (consistent with first object structure)
      const newCopyright = {
        title: values.title || '',
        typeOfRights: values.typeOfRights || '',
        regOffice: values.regOffice,
        appId: values.appId || '',
        coOwner: { addCredit: [] }, // Always use consistent object format
        pending: values.pending || false,
        filingDate: {
          day: getDayForAPI(values.filingDay),
          month:
            values.filingMonth === 'MM'
              ? ''
              : getMonthNumber(values.filingMonth).toString().padStart(2, '0'),
          year: values.filingYear === 'YYYY' ? '' : values.filingYear,
        },
        issueDate: {
          day: getDayForAPI(values.issueDay),
          month:
            values.issueMonth === 'MM'
              ? ''
              : getMonthNumber(values.issueMonth).toString().padStart(2, '0'),
          year: values.issueYear === 'YYYY' ? '' : values.issueYear,
        },
      };

      // Add to existing copyrights & patents array
      const updatedCopyrightsPatents = [...copyrightsPatentsProp, newCopyright];

      // Patch API call
      await patchUserProfile.mutateAsync([
        {
          op: 'replace',
          path: '/profileData/copyrightsPatent',
          value: updatedCopyrightsPatents,
        },
      ]);

      setIsAddCopyrightDialogOpen(false);
    } catch (error) {
      console.error('Error adding copyright/patent:', error);
    }
  };

  const handleEditCopyright = async (values: any) => {
    if (!editingCopyright) return;

    try {
      // Transform form values to match the API format (consistent with first object structure)
      const updatedCopyright = {
        title: values.title || '',
        typeOfRights: values.typeOfRights || '',
        regOffice: values.regOffice,
        appId: values.appId || '',
        coOwner: { addCredit: [] }, // Always use consistent object format
        pending: values.pending || false,
        filingDate: {
          day: getDayForAPI(values.filingDay),
          month:
            values.filingMonth === 'MM'
              ? ''
              : getMonthNumber(values.filingMonth).toString().padStart(2, '0'),
          year: values.filingYear === 'YYYY' ? '' : values.filingYear,
        },
        issueDate: {
          day: getDayForAPI(values.issueDay),
          month:
            values.issueMonth === 'MM'
              ? ''
              : getMonthNumber(values.issueMonth).toString().padStart(2, '0'),
          year: values.issueYear === 'YYYY' ? '' : values.issueYear,
        },
      };

      const updatedCopyrightsPatents = [...copyrightsPatentsProp];
      updatedCopyrightsPatents[editingCopyright.index] = updatedCopyright;

      // Patch API call
      await patchUserProfile.mutateAsync([
        {
          op: 'replace',
          path: '/profileData/copyrightsPatent',
          value: updatedCopyrightsPatents,
        },
      ]);

      setIsAddCopyrightDialogOpen(false);
      setEditingCopyright(null);
    } catch (error) {
      console.error('Error editing copyright/patent:', error);
    }
  };

  const handleDeleteCopyright = async () => {
    if (!editingCopyright) return;

    try {
      const updatedCopyrightsPatents = copyrightsPatentsProp.filter(
        (_, index) => index !== editingCopyright.index,
      );

      // Patch API call
      await patchUserProfile.mutateAsync([
        {
          op: 'replace',
          path: '/profileData/copyrightsPatent',
          value: updatedCopyrightsPatents,
        },
      ]);

      setIsAddCopyrightDialogOpen(false);
      setEditingCopyright(null);
    } catch (error) {
      console.error('Error deleting copyright/patent:', error);
    }
  };

  // Memoized function to handle copyright editing to prevent infinite re-renders
  const handleCopyrightEdit = useCallback(
    (copyright: CopyrightPatent, index: number) => {
      const coOwnerValue =
        typeof copyright.coOwner === 'string'
          ? copyright.coOwner
          : (copyright.coOwner as any)?.addCredit?.join(', ') || '';

      const editData = {
        title: copyright.title || '',
        typeOfRights: copyright.typeOfRights || '',
        regOffice: copyright.regOffice || '',
        appId: copyright.appId || '',
        coOwner: coOwnerValue,
        filingMonth: getMonthName(copyright.filingDate?.month || '') || 'MM',
        filingDay: getDayForForm(copyright.filingDate?.day),
        filingYear: copyright.filingDate?.year || 'YYYY',
        issueMonth: getMonthName(copyright.issueDate?.month || '') || 'MM',
        issueDay: getDayForForm(copyright.issueDate?.day),
        issueYear: copyright.issueDate?.year || 'YYYY',
        pending: copyright.pending || false,
      };
      setEditingCopyright({ index, data: editData });
    },
    [],
  );

  // Handlers for Education & Employment dropdown options
  const handleDialogOpen = (dialogType: string) => {
    if (dialogType === 'Employment') {
      setIsAddEmploymentDialogOpen(true);
    } else if (dialogType === 'Education') {
      setIsAddEducationDialogOpen(true);
    } else if (dialogType === 'Training') {
      setIsAddTrainingDialogOpen(true);
    } else if (dialogType === 'Certification') {
      setIsAddCertificationDialogOpen(true);
    } else if (dialogType === 'License') {
      setIsAddLicenseDialogOpen(true);
    } else if (dialogType === 'Awards & Nominations') {
      setIsAddAwardsDialogOpen(true);
    } else if (dialogType === 'Exhibitions') {
      setIsAddExhibitionDialogOpen(true);
    } else if (dialogType === 'Copyrights & Patents') {
      setIsAddCopyrightDialogOpen(true);
    } else {
      setActiveDialog(dialogType);
    }
  };

  const handleDialogClose = () => {
    setActiveDialog(null);
  };

  const handleDialogSave = (dialogType: string, values: any) => {
    // TODO: Implement save logic for each dialog type
    console.log(`Saving ${dialogType}:`, values);
    setActiveDialog(null);
  };

  // Placeholder dialog components (these would be separate components in practice)
  const renderDialog = () => {
    if (!activeDialog) return null;

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
        <div className="mx-4 w-full max-w-md rounded-lg bg-white p-6 dark:bg-neutral-800">
          <h2 className="mb-4 text-xl font-semibold text-neutral-900 dark:text-neutral-100">
            Add {activeDialog}
          </h2>
          <p className="mb-6 text-neutral-600 dark:text-neutral-400">
            {activeDialog} dialog content will be implemented here.
          </p>
          <div className="flex justify-end space-x-3">
            <button
              onClick={handleDialogClose}
              className="px-4 py-2 text-sm font-medium text-neutral-600 hover:text-neutral-800 dark:text-neutral-400 dark:hover:text-neutral-200">
              Cancel
            </button>
            <button
              onClick={() => handleDialogSave(activeDialog, {})}
              className="rounded bg-neutral-900 px-4 py-2 text-sm font-medium text-white hover:bg-neutral-800 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200">
              Save
            </button>
          </div>
        </div>
      </div>
    );
  };

  if (isLoading) {
    return (
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <CustomCard>
            <div className="flex items-center justify-between p-6">
              <div className="text-[22px] font-semibold text-neutral-900 dark:text-neutral-100">
                Education & Employment
              </div>
              {isPublicView && (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <IconButton ariaLabel="Add education">
                      <Pencil size={14} color="#050505" />
                    </IconButton>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-48">
                    <DropdownMenuItem
                      onClick={() => handleDialogOpen('Employment')}
                      className="cursor-pointer">
                      Employment
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() => handleDialogOpen('Education')}
                      className="cursor-pointer">
                      Education
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() => handleDialogOpen('Training')}
                      className="cursor-pointer">
                      Training Courses
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() => handleDialogOpen('Certification')}
                      className="cursor-pointer">
                      Certification
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() => handleDialogOpen('License')}
                      className="cursor-pointer">
                      License
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              )}
            </div>
            <div className="flex items-center justify-between p-6 pt-0">
              <div className="text-[22px] font-semibold text-neutral-900 dark:text-neutral-100">
                Achievements
              </div>
              {isSelfViewing && !isPublicView && (
                <IconButton ariaLabel="Add achievement">
                  <Pencil size={14} color="#050505" />
                </IconButton>
              )}
            </div>
          </CustomCard>
        </div>
        <div className="lg:col-span-8">
          <CustomCard>
            <div className="p-6 pb-0 text-[22px] font-semibold text-neutral-900 dark:text-neutral-100">
              Work Credits
            </div>
            <CustomCardBody>
              <div className="flex items-center justify-center py-16">
                <div className="text-neutral-500 dark:text-neutral-400">
                  Loading credits...
                </div>
              </div>
            </CustomCardBody>
          </CustomCard>
        </div>
      </div>
    );
  }
  return (
    <div className="grid gap-6 md:grid-cols-12">
      <div className="mb-6 md:col-span-4 md:mb-0">
        <CustomCard>
          <div className="flex items-center justify-between px-[30px] pb-[15px] pt-[30px]">
            <div className="text-[22px] font-semibold text-neutral-900 dark:text-neutral-100">
              Education & Employment
            </div>
            {isSelfViewing && !isPublicView && (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <IconButton ariaLabel="Add education">
                    <Plus size={14} color="#050505" />
                  </IconButton>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48">
                  <DropdownMenuItem
                    onClick={() => handleDialogOpen('Employment')}
                    className="cursor-pointer">
                    Employment
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => handleDialogOpen('Education')}
                    className="cursor-pointer">
                    Education
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => handleDialogOpen('Training')}
                    className="cursor-pointer">
                    Training Courses
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => handleDialogOpen('Certification')}
                    className="cursor-pointer">
                    Certification
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => handleDialogOpen('License')}
                    className="cursor-pointer">
                    License
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </div>

          {/* Employment Display */}
          {employment.length > 0 && (
            <div>
              <div className="p-6 pb-0">
                <h4 className="font-sans text-[16px] font-normal text-neutral-700 dark:text-neutral-300">
                  Employment ({employment.length})
                </h4>
              </div>
              {employment.map((emp: Employment, index: number) => (
                <EmploymentItem
                  key={index}
                  data={{
                    professionalTitle: emp.professionalTitle,
                    companyBusinessBrand: emp.companyBusinessBrand,
                    employmentCategory: emp.employmentCategory,
                    location: emp.location,
                    startDate: emp.startDate,
                    endDate: emp.endDate,
                    present: emp.present,
                    roleDescription: emp.roleDescription,
                  }}
                  isPublicView={isPublicView}
                  onEdit={() => {
                    // Convert API data to dialog format for editing
                    const editData = {
                      professionalTitle: emp.professionalTitle || '',
                      companyBusinessBrand: emp.companyBusinessBrand || '',
                      employmentCategory:
                        typeof emp.employmentCategory === 'number'
                          ? EmploymentUtils.getEmploymentCategoryName(
                              emp.employmentCategory,
                            )
                          : emp.employmentCategory || '',
                      location: emp.location || '',
                      startMonth: getMonthName(emp.startDate?.startMonth || ''),
                      startYear: emp.startDate?.startYear || '',
                      endMonth: emp.present
                        ? ''
                        : getMonthName(emp.endDate?.startMonth || ''),
                      endYear: emp.present ? '' : emp.endDate?.startYear || '',
                      currentlyWorking: emp.present || false,
                      roleDescription: emp.roleDescription || '',
                    };
                    setEditingEmployment({ index, data: editData });
                  }}
                />
              ))}
            </div>
          )}

          {/* Education Display */}
          {education.length > 0 && (
            <div className="border-t border-neutral-200 dark:border-neutral-700">
              <div className="p-6 pb-0">
                <h4 className="font-sans text-[16px] font-normal text-neutral-700 dark:text-neutral-300">
                  Education ({education.length})
                </h4>
              </div>
              {education.map((edu: Education, index: number) => (
                <EducationItem
                  key={index}
                  data={{
                    schoolUniversity: edu.schoolUniversity,
                    degree: edu.degree,
                    areaOfStudy: edu.areaOfStudy,
                    location: edu.location,
                    startDate: edu.startDate,
                    endDate: edu.endDate,
                    present: edu.present,
                    description: edu.description,
                  }}
                  isPublicView={isPublicView}
                  onEdit={() => {
                    // Convert API data to dialog format for editing
                    const editData = {
                      schoolUniversity: edu.schoolUniversity || '',
                      degree: edu.degree || '',
                      areaOfStudy: edu.areaOfStudy || '',
                      location: edu.location || '',
                      startMonth: getMonthName(edu.startDate?.startMonth || ''),
                      startYear: edu.startDate?.startYear || '',
                      endMonth: edu.present
                        ? ''
                        : getMonthName(edu.endDate?.startMonth || ''),
                      endYear: edu.present ? '' : edu.endDate?.startYear || '',
                      currentlyStudent: edu.present || false,
                      description: edu.description || '',
                    };
                    setEditingEducation({ index, data: editData });
                  }}
                />
              ))}
            </div>
          )}

          {/* Training Display */}
          {training.length > 0 && (
            <div>
              <div className="p-6 pb-0">
                <h4 className="font-sans text-[16px] font-normal text-neutral-700 dark:text-neutral-300">
                  Training Courses ({training.length})
                </h4>
              </div>
              {training.map((train: Training, index: number) => (
                <TrainingItem
                  key={index}
                  data={{
                    schoolUniversityInstitute: train.schoolUniversityInstitute,
                    course: train.course,
                    location: train.location,
                    startDate: train.startDate,
                    endDate: train.endDate,
                    present: train.present,
                    trainerInstructor: train.trainerInstructor,
                  }}
                  isPublicView={isPublicView}
                  onEdit={() => {
                    // Convert API data to dialog format for editing
                    const editData = {
                      schoolUniversityInstitute:
                        train.schoolUniversityInstitute || '',
                      course: train.course || '',
                      location: train.location || '',
                      startMonth: getMonthName(
                        train.startDate?.startMonth || '',
                      ),
                      startYear: train.startDate?.startYear || '',
                      endMonth: train.present
                        ? ''
                        : getMonthName(train.endDate?.startMonth || ''),
                      endYear: train.present
                        ? ''
                        : train.endDate?.startYear || '',
                      currentlyPursuing: train.present || false,
                      trainerInstructor: train.trainerInstructor || '',
                    };
                    setEditingTraining({ index, data: editData });
                  }}
                />
              ))}
            </div>
          )}

          {/* Certification Display */}
          {certification.length > 0 && (
            <div className="border-t border-neutral-200 dark:border-neutral-700">
              <div className="p-6 pb-0">
                <h4 className="font-sans text-[16px] font-normal text-neutral-700 dark:text-neutral-300">
                  Certifications ({certification.length})
                </h4>
              </div>
              {certification.map((cert: Certification, index: number) => (
                <CertificationItem
                  key={index}
                  data={{
                    certificate: cert.certificate,
                    providerOrganization: cert.providerOrganization,
                    issueDate: cert.issueDate,
                    expirationDate: cert.expirationDate,
                    neverExpire: cert.neverExpire,
                    certificateID: cert.certificateID,
                    url: cert.url,
                  }}
                  isPublicView={isPublicView}
                  onEdit={() => {
                    // Convert API data to dialog format for editing
                    const editData = {
                      certificate: cert.certificate || '',
                      providerOrganization: cert.providerOrganization || '',
                      issueMonth: getMonthName(
                        cert.issueDate?.startMonth || '',
                      ),
                      issueYear: cert.issueDate?.startYear || '',
                      expirationMonth: cert.neverExpire
                        ? ''
                        : getMonthName(cert.expirationDate?.startMonth || ''),
                      expirationYear: cert.neverExpire
                        ? ''
                        : cert.expirationDate?.startYear || '',
                      neverExpire: cert.neverExpire || false,
                      certificateID: cert.certificateID || '',
                      url: cert.url || '',
                    };
                    setEditingCertification({ index, data: editData });
                  }}
                />
              ))}
            </div>
          )}

          {/* License Display */}
          {license.length > 0 && (
            <div className="border-t border-neutral-200 dark:border-neutral-700">
              <div className="p-6 pb-0">
                <h4 className="font-sans text-[16px] font-normal text-neutral-700 dark:text-neutral-300">
                  Licenses ({license.length})
                </h4>
              </div>
              {license.map((lic: License, index: number) => (
                <LicenseItem
                  key={index}
                  data={{
                    license: lic.license,
                    issuingOrganization: lic.issuingOrganization,
                    issueDate: lic.issueDate,
                    expirationDate: lic.expirationDate,
                    neverExpire: lic.neverExpire,
                    licenseID: lic.licenseID,
                    url: lic.url,
                  }}
                  isPublicView={isPublicView}
                  onEdit={() => {
                    // Convert API data to dialog format for editing
                    const editData = {
                      license: lic.license || '',
                      issuingOrganization: lic.issuingOrganization || '',
                      issueMonth: getMonthName(lic.issueDate?.startMonth || ''),
                      issueYear: lic.issueDate?.startYear || '',
                      expirationMonth: lic.neverExpire
                        ? ''
                        : getMonthName(lic.expirationDate?.startMonth || ''),
                      expirationYear: lic.neverExpire
                        ? ''
                        : lic.expirationDate?.startYear || '',
                      neverExpire: lic.neverExpire || false,
                      licenseID: lic.licenseID || '',
                      url: lic.url || '',
                    };
                    setEditingLicense({ index, data: editData });
                  }}
                />
              ))}
            </div>
          )}

          {/* Empty state for Education & Employment when no data exists */}
          {employment.length === 0 &&
            education.length === 0 &&
            training.length === 0 &&
            certification.length === 0 &&
            license.length === 0 && (
              <div className="p-6">
                <div className="rounded-lg p-6 text-center text-sm text-neutral-500 dark:text-neutral-400">
                  {isSelfViewing
                    ? 'Add your education and employment details'
                    : 'No education and employment details added'}
                </div>
              </div>
            )}

          {/* Always show Achievements header with add button */}
          <div className="flex items-center justify-between p-[30px] pt-0">
            <div className="text-[22px] font-semibold text-neutral-900 dark:text-neutral-100">
              Achievements
            </div>
            {!isPublicView && (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <IconButton ariaLabel="Add achievement">
                    <Plus size={14} color="#050505" />
                  </IconButton>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-64">
                  <DropdownMenuItem
                    onClick={() => handleDialogOpen('Awards & Nominations')}
                    className="cursor-pointer">
                    Awards & Nominations
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => handleDialogOpen('Exhibitions')}
                    className="cursor-pointer">
                    Exhibitions
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => handleDialogOpen('Copyrights & Patents')}
                    className="cursor-pointer">
                    Copyrights & Patents
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </div>

          {/* Awards & Nominations Display */}
          {awardsNominationsProp.length > 0 && (
            <div className="border-t border-neutral-200 dark:border-neutral-700">
              <div className="p-6 pb-0">
                <h4 className="font-sans text-[16px] font-normal text-neutral-700 dark:text-neutral-300">
                  Awards & Nominations ({awardsNominationsProp.length})
                </h4>
              </div>
              {awardsNominationsProp.map((award: Award, index: number) => (
                <AwardItem
                  key={index}
                  data={{
                    titleCategory: award.titleCategory,
                    awardIssuer: award.awardIssuer,
                    result: award.result,
                    issueMonth: award.issueDate?.startMonth,
                    issueYear: award.issueDate?.startYear,
                    associatedWorkCredit: award.associatedWorkCredit,
                  }}
                  isPublicView={isPublicView}
                  onEdit={() => {
                    // Convert API data to dialog format for editing
                    const editData = {
                      titleCategory: award.titleCategory || '',
                      awardIssuer: award.awardIssuer || '',
                      result:
                        typeof award.result === 'number'
                          ? AwardUtils.getResultName(award.result)
                          : award.result || '',
                      issueMonth: getMonthName(
                        award.issueDate?.startMonth || '',
                      ),
                      issueYear: award.issueDate?.startYear || '',
                      associatedWorkCredit: award.associatedWorkCredit || '',
                    };
                    setEditingAwards({ index, data: editData });
                  }}
                />
              ))}
            </div>
          )}

          {/* Exhibitions Display */}
          {exhibitionsProp.length > 0 && (
            <div className="border-t border-neutral-200 dark:border-neutral-700">
              <div className="p-6 pb-0">
                <h4 className="font-sans text-[16px] font-normal text-neutral-700 dark:text-neutral-300">
                  Exhibitions ({exhibitionsProp.length})
                </h4>
              </div>
              {exhibitionsProp.map((exhibition: Exhibition, index: number) => (
                <ExhibitionItem
                  key={index}
                  data={{
                    title: exhibition.title,
                    location: exhibition.location,
                    endDate: exhibition.endDate,
                  }}
                  isPublicView={isPublicView}
                  onEdit={() => {
                    // Convert API data to dialog format for editing
                    const editData = {
                      title: exhibition.title || '',
                      location: exhibition.location || '',
                      endDay: exhibition.endDate?.day || '',
                      endMonth: getMonthName(exhibition.endDate?.month || ''),
                      endYear: exhibition.endDate?.year || '',
                    };
                    setEditingExhibition({ index, data: editData });
                  }}
                />
              ))}
            </div>
          )}

          {/* Copyrights & Patents Display */}
          {copyrightsPatentsProp.length > 0 && (
            <div className="border-t border-neutral-200 dark:border-neutral-700">
              <div className="p-6 pb-0">
                <h4 className="font-sans text-[16px] font-normal text-neutral-700 dark:text-neutral-300">
                  Copyrights & Patents ({copyrightsPatentsProp.length})
                </h4>
              </div>
              {copyrightsPatentsProp.map(
                (copyright: CopyrightPatent, index: number) => (
                  <CopyrightPatentItem
                    key={index}
                    data={{
                      title: copyright.title,
                      typeOfRights: copyright.typeOfRights,
                      regOffice: copyright.regOffice,
                      appId: copyright.appId,
                      coOwner:
                        typeof copyright.coOwner === 'string'
                          ? copyright.coOwner
                          : (copyright.coOwner as any)?.addCredit?.join(', ') ||
                            '',
                      filingDate: copyright.filingDate,
                    }}
                    isPublicView={isPublicView}
                    onEdit={() => handleCopyrightEdit(copyright, index)}
                  />
                ),
              )}
            </div>
          )}

          {/* Empty state for Achievements when no data exists */}
          {awardsNominationsProp.length === 0 &&
            exhibitionsProp.length === 0 &&
            copyrightsPatentsProp.length === 0 && (
              <div className="p-6">
                <div className="rounded-lg p-6 text-center text-sm text-neutral-500 dark:text-neutral-400">
                  {isSelfViewing
                    ? 'Add your achievements and awards'
                    : 'No achievements and awards added'}
                </div>
              </div>
            )}
        </CustomCard>
      </div>
      <div className="mb-6 md:col-span-8 md:mb-0">
        <CustomCard>
          <div className="flex items-center justify-between p-6 pb-0">
            <div className="text-[22px] font-semibold text-neutral-900 dark:text-neutral-100">
              Work Credits
            </div>
            {credits.length > 0 && (
              <button
                onClick={() => setIsAddCreditDialogOpen(true)}
                className="rounded-full bg-neutral-900 px-4 py-2 text-sm font-medium text-white hover:bg-neutral-800 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200">
                New Credit
              </button>
            )}
          </div>
          {credits.length === 0 ? (
            <CustomCardBody>
              <div className="flex flex-col items-center py-16 text-center">
                <div className="text-xl font-semibold text-neutral-900 dark:text-neutral-100">
                  {isSelfViewing
                    ? 'Start adding your work credits'
                    : 'No work credits added'}
                </div>
                <p className="mt-2 max-w-xl text-sm text-neutral-600 dark:text-neutral-400">
                  {isSelfViewing
                    ? 'Start listing all the work you have done, and get visibility to the hottest projects today'
                    : 'This user has not added any work credits yet'}
                </p>
                {isSelfViewing && (
                  <button
                    onClick={() => setIsAddCreditDialogOpen(true)}
                    className="mt-6 rounded-full bg-neutral-900 px-5 py-2 text-sm font-medium text-white dark:bg-white dark:text-neutral-900">
                    New Work Credit
                  </button>
                )}
              </div>
            </CustomCardBody>
          ) : (
            transformedCredits.map((credit: any, index: number) => (
              <ProjectItem
                key={credit.id}
                data={credit}
                isPublicView={isPublicView}
                onEdit={() => {
                  // Convert back to dialog format for editing
                  const editData = {
                    productionType:
                      CreditUtils.getProductionTypeName(
                        credits[index]?.productionType as number,
                      ) || '',
                    projectName: credits[index]?.projectName || '',
                    role: credits[index]?.role || '',
                    productionCompany: credits[index]?.productionCompany || '',
                    startMonth: credit.startMonth || '',
                    startYear: credits[index]?.startDate?.startYear || '',
                    endMonth: credit.endMonth || '',
                    endYear: credits[index]?.endDate?.startYear || '',
                    currentlyWorking: credits[index]?.present || false,
                    associatedWith:
                      CreditUtils.getAssociatedWithName(
                        credits[index]?.associatedWith as number,
                      ) || '',
                    projectUrl: credits[index]?.projectUrl || '',
                    description: credits[index]?.description || '',
                    visibility: 'private', // Default value
                  };
                  setEditingCredit({ index, data: editData });
                }}
                className="border-0 border-none"
              />
            ))
          )}
        </CustomCard>
      </div>

      {/* Add/Edit Credit Dialog */}
      <AddCreditDialog
        isOpen={isAddCreditDialogOpen || !!editingCredit}
        onClose={() => {
          setIsAddCreditDialogOpen(false);
          setEditingCredit(null);
        }}
        onSave={editingCredit ? handleEditCredit : handleAddCredit}
        onDelete={editingCredit ? handleDeleteCredit : undefined}
        isLoading={patchUserProfile.isPending}
        initialValues={editingCredit?.data}
        isEditMode={!!editingCredit}
      />

      {/* Add/Edit Employment Dialog */}
      <AddEmploymentDialog
        isOpen={isAddEmploymentDialogOpen || !!editingEmployment}
        onClose={() => {
          setIsAddEmploymentDialogOpen(false);
          setEditingEmployment(null);
        }}
        onSave={editingEmployment ? handleEditEmployment : handleAddEmployment}
        onDelete={editingEmployment ? handleDeleteEmployment : undefined}
        isLoading={patchUserProfile.isPending}
        initialValues={editingEmployment?.data}
        isEditMode={!!editingEmployment}
      />

      {/* Add/Edit Education Dialog */}
      <AddEducationDialog
        isOpen={isAddEducationDialogOpen || !!editingEducation}
        onClose={() => {
          setIsAddEducationDialogOpen(false);
          setEditingEducation(null);
        }}
        onSave={editingEducation ? handleEditEducation : handleAddEducation}
        onDelete={editingEducation ? handleDeleteEducation : undefined}
        isLoading={patchUserProfile.isPending}
        initialValues={editingEducation?.data}
        isEditMode={!!editingEducation}
      />

      {/* Add/Edit Training Dialog */}
      <AddTrainingDialog
        isOpen={isAddTrainingDialogOpen || !!editingTraining}
        onClose={() => {
          setIsAddTrainingDialogOpen(false);
          setEditingTraining(null);
        }}
        onSave={editingTraining ? handleEditTraining : handleAddTraining}
        onDelete={editingTraining ? handleDeleteTraining : undefined}
        isLoading={patchUserProfile.isPending}
        initialValues={editingTraining?.data}
        isEditMode={!!editingTraining}
      />

      {/* Add/Edit Certification Dialog */}
      <AddCertificationDialog
        isOpen={isAddCertificationDialogOpen || !!editingCertification}
        onClose={() => {
          setIsAddCertificationDialogOpen(false);
          setEditingCertification(null);
        }}
        onSave={
          editingCertification
            ? handleEditCertification
            : handleAddCertification
        }
        onDelete={editingCertification ? handleDeleteCertification : undefined}
        isLoading={patchUserProfile.isPending}
        initialValues={editingCertification?.data}
        isEditMode={!!editingCertification}
      />

      {/* Add/Edit License Dialog */}
      <AddLicenseDialog
        isOpen={isAddLicenseDialogOpen || !!editingLicense}
        onClose={() => {
          setIsAddLicenseDialogOpen(false);
          setEditingLicense(null);
        }}
        onSave={editingLicense ? handleEditLicense : handleAddLicense}
        onDelete={editingLicense ? handleDeleteLicense : undefined}
        isLoading={patchUserProfile.isPending}
        initialValues={editingLicense?.data}
        isEditMode={!!editingLicense}
      />

      {/* Add/Edit Awards & Nominations Dialog */}
      <AddAwardsDialog
        isOpen={isAddAwardsDialogOpen || !!editingAwards}
        onClose={() => {
          setIsAddAwardsDialogOpen(false);
          setEditingAwards(null);
        }}
        onSave={editingAwards ? handleEditAwards : handleAddAwards}
        onDelete={editingAwards ? handleDeleteAwards : undefined}
        isLoading={patchUserProfile.isPending}
        initialValues={editingAwards?.data}
        isEditMode={!!editingAwards}
      />

      <AddExhibitionDialog
        isOpen={isAddExhibitionDialogOpen || !!editingExhibition}
        onClose={() => {
          setIsAddExhibitionDialogOpen(false);
          setEditingExhibition(null);
        }}
        onSave={editingExhibition ? handleEditExhibition : handleAddExhibition}
        onDelete={editingExhibition ? handleDeleteExhibition : undefined}
        isLoading={patchUserProfile.isPending}
        initialValues={editingExhibition?.data}
        isEditMode={!!editingExhibition}
      />

      {/* Memoize initialValues to prevent unnecessary re-renders */}
      {useMemo(() => {
        const copyrightInitialValues = editingCopyright?.data || {};
        return (
          <AddCopyrightPatentDialog
            isOpen={isAddCopyrightDialogOpen || !!editingCopyright}
            onClose={() => {
              setIsAddCopyrightDialogOpen(false);
              setEditingCopyright(null);
            }}
            onSave={editingCopyright ? handleEditCopyright : handleAddCopyright}
            onDelete={editingCopyright ? handleDeleteCopyright : undefined}
            isLoading={patchUserProfile.isPending}
            initialValues={copyrightInitialValues}
            isEditMode={!!editingCopyright}
          />
        );
      }, [
        isAddCopyrightDialogOpen,
        editingCopyright,
        patchUserProfile.isPending,
        handleEditCopyright,
        handleAddCopyright,
        handleDeleteCopyright,
      ])}

      {/* Education & Employment Dialog */}
      {renderDialog()}
    </div>
  );
};

export default CreditsTab;

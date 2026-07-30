'use client';
import { Button } from '@shared/ui/Button';
import { Tag } from '@shared/ui/Tag';
import ExpandableText from './ExpandableText';
import { useCastingByFilterForLanding } from '@shared/query';

const data = {
  castingSearchResultDtoList: [
    {
      castingProjectDetailDto: {
        castingProjectDetailId: 478575,
        projectTitle: 'Test_title_12_05_25_new',
        productionType: 'Music Video',
        genresType: ["Men's Wear"],
        productionCompanyName: 'Test0425',
        projectDescription: 'test description',
        anyContractDetails: '',
        attachFileUrl: [
          'https://storage.googleapis.com/trendsobject-stg/300x300/478500/profile/PROFILE/39af241e-12a0-4e82-97bb-74e54c0b3e98_20250512050042322.jpg',
        ],
        displayDateTime: '2 Months ago',
        unionMembershipStatus: ['ACTRA'],
        collaborators: null,
        invitedUsers: null,
        compensationBudgetDetailsType: 'Unpaid',
        compensationBudgetDetailsBase: '',
        compensationBudgetDetailsAmount: null,
        listingPostDateStr: '2025/05/12',
        listingPostDate: '2025-05-12T00:00:00.000+00:00',
        listingExpirationDateStr: '2025/07/12',
        listingExpirationDate: '2025-07-12T00:00:00.000+00:00',
        listingExpirationType: '2 Months',
        userId: 478500,
        castingProjectStatus: 'POST',
        username: null,
        attachmentURL:
          'https://storage.googleapis.com/trendsobject-stg/300x300/478500/profile/PROFILE/39af241e-12a0-4e82-97bb-74e54c0b3e98_20250512050042322.jpg',
        nonMonetaryBenefits: [],
        details: {
          amount: '',
          minAmount: '',
          profileURL:
            'https://gs.media.stg.trendsapio.com/500x500/478500/profile/PROFILE/f085fd3d-6d0c-487a-adf3-5c1e742a05e2_20250429062729580.png',
          expectedHours: '48',
          otherBenefits: '',
          currencySymbol: '',
          amountRangeChecked: false,
          compensationDetails: 'this is an unpaid compensation',
          collaborationSelected: false,
          showBudgetExtraDetails: false,
          productionCompanyContact: '+1 9999999999',
          productionCompanyWebsite: 'www.test.com',
        },
      },
      castingRolesRequirementDto: {
        castingRolesRequirementId: 478577,
        castingProjectDetailId: null,
        seekingTalentFrom: 'LOCAL',
        seekingTalentLocation: '',
        seekingTalentCountry: [],
        username: null,
        castingRoleDtos: [
          {
            castingRoleId: 478578,
            roleTitle: 'Test_Role_12_05_25',
            roleTitleType: 'Models',
            roleDescription: 'test role description',
            roleSkillsGenres: ['Others', 'Fashion Designing'],
            gender: 'Male',
            ethnicity: '',
            ageRangeFrom: 18,
            applicantsCount: 0,
            ageRangeTo: 30,
            languages: {
              language: [
                {
                  language: 'English',
                  proficiency: 'Expert',
                },
              ],
            },
            accessDialect: 'Scottish',
            nudity: 'Partial',
            remoteOpportunity: false,
            portfolioMediaUrl: null,
            castingRolesRequirement: null,
            nonMonetaryBenefits: [],
            details: {
              jobTitle: 'Test_title_12_05_25',
              minAmount: '',
              expectedHours: '48',
              otherBenefits: '',
              requiredMedia: 'Photo/Image',
              currencySymbol: '',
              amountRangeChecked: false,
              compensationDetails: 'this is an unpaid compensation type',
              collaborationSelected: false,
              compensationBudgetDetailsAmount: '',
            },
          },
        ],
        details: null,
      },
      cityCountry: ['New York,United States'],
      creator: false,
    },
    {
      castingProjectDetailDto: {
        castingProjectDetailId: 478544,
        projectTitle: 'Test_title_29_04_25',
        productionType: 'Modeling',
        genresType: ["Men's Wear", "Women's Wear"],
        productionCompanyName: 'Test0425',
        projectDescription: 'This is the test description 29_04_25',
        anyContractDetails: '',
        attachFileUrl: [
          '478500/profile/PROFILE/f968f544-94ab-451c-a105-a64502442235_20250429061044236.jpg',
        ],
        displayDateTime: '3 Months ago',
        unionMembershipStatus: ['ACTRA'],
        collaborators: null,
        invitedUsers: null,
        compensationBudgetDetailsType: 'Unpaid',
        compensationBudgetDetailsBase: '',
        compensationBudgetDetailsAmount: null,
        listingPostDateStr: '2025/04/29',
        listingPostDate: '2025-04-29T00:00:00.000+00:00',
        listingExpirationDateStr: '2025/05/01',
        listingExpirationDate: '2025-05-01T00:00:00.000+00:00',
        listingExpirationType: 'CUSTOM',
        userId: 478500,
        castingProjectStatus: 'POST',
        username: null,
        attachmentURL:
          '478500/profile/PROFILE/f968f544-94ab-451c-a105-a64502442235_20250429061044236.jpg',
        nonMonetaryBenefits: [],
        details: {
          profileURL:
            'https://gs.media.stg.trendsapio.com/500x500/478500/profile/PROFILE/f085fd3d-6d0c-487a-adf3-5c1e742a05e2_20250429062729580.png',
        },
      },
      castingRolesRequirementDto: {
        castingRolesRequirementId: 478546,
        castingProjectDetailId: null,
        seekingTalentFrom: 'LOCAL',
        seekingTalentLocation: '',
        seekingTalentCountry: [],
        username: null,
        castingRoleDtos: [
          {
            castingRoleId: 478547,
            roleTitle: 'Test_Role_29_04_25',
            roleTitleType: 'Models',
            roleDescription: 'Test Description 29_04_25',
            roleSkillsGenres: ['Fashion Designing'],
            gender: 'Male',
            ethnicity: '',
            ageRangeFrom: 18,
            applicantsCount: 1,
            ageRangeTo: 36,
            languages: {
              language: [
                {
                  language: 'English',
                  proficiency: 'Expert',
                },
                {
                  language: 'French',
                  proficiency: 'Beginner',
                },
              ],
            },
            accessDialect: 'Scottish',
            nudity: 'Partial',
            remoteOpportunity: false,
            portfolioMediaUrl: null,
            castingRolesRequirement: null,
            nonMonetaryBenefits: [],
            details: {
              jobTitle: 'Test_title_29_04_25',
              minAmount: '',
              expectedHours: '48',
              otherBenefits: '',
              requiredMedia: 'Photo/Image,Video/Reel,Resume,Cover Letter',
              currencySymbol: '',
              amountRangeChecked: false,
              compensationDetails: '',
              collaborationSelected: false,
              compensationBudgetDetailsAmount: '',
            },
          },
        ],
        details: null,
      },
      cityCountry: [],
      creator: false,
    },
    {
      castingProjectDetailDto: {
        castingProjectDetailId: 478534,
        projectTitle: 'Testing a casting 2025',
        productionType: 'Modeling',
        genresType: ['Kids Wear'],
        productionCompanyName: 'Test Portal22',
        projectDescription:
          'Testing a casting 2025Testing a casting 2025Testing a casting 2025Testing a casting 2025Testing a casting 2025Testing a casting 2025Testing a casting 2025Testing a casting 2025\n\nTesting a casting 2025Testing a casting 2025Testing a casting 2025Testing a casting 2025Testing a casting 2025Testing a casting 2025Testing a casting 2025Testing a casting 2025Testing a casting 2025Testing a casting 2025Testing a casting 2025Testing a casting 2025Testing a casting 2025Testing a casting 2025Testing a casting 2025',
        anyContractDetails: '',
        attachFileUrl: [
          'https://storage.googleapis.com/trendsobject-stg/300x300/478500/profile/PROFILE/39af241e-12a0-4e82-97bb-74e54c0b3e98_20250512050042322.jpg',
          '5380/profile/PROFILE/f38fb355-cace-45c3-ad4c-7a2a67443eb2_20250427125345148.jpeg',
          '5380/profile/PROFILE/e335afb2-854c-44de-94e9-e87c4cb39148_20250427125345491.jpeg',
          '5380/profile/PROFILE/6444f419-da50-45ef-9d69-059052bc29e6_20250427125345148.jpeg',
        ],
        displayDateTime: '3 Months ago',
        unionMembershipStatus: ['AFM'],
        collaborators: null,
        invitedUsers: null,
        compensationBudgetDetailsType: 'Paid',
        compensationBudgetDetailsBase: 'Fixed Price',
        compensationBudgetDetailsAmount: 200,
        listingPostDateStr: '2025/04/27',
        listingPostDate: '2025-04-27T00:00:00.000+00:00',
        listingExpirationDateStr: '2025/07/27',
        listingExpirationDate: '2025-07-27T00:00:00.000+00:00',
        listingExpirationType: '3 Months',
        userId: 5380,
        castingProjectStatus: 'POST',
        username: null,
        attachmentURL:
          'https://storage.googleapis.com/trendsobject-stg/300x300/478500/profile/PROFILE/39af241e-12a0-4e82-97bb-74e54c0b3e98_20250512050042322.jpg',
        additionalMedia: [],
        nonMonetaryBenefits: [],
        details: {
          minAmount: '100',
          profileURL:
            'https://gs.media.stg.trendsapio.com/500x500/478500/profile/PROFILE/f085fd3d-6d0c-487a-adf3-5c1e742a05e2_20250429062729580.png',
          locationName: 'New York',
          expectedHours: '22',
          amountRangeChecked: true,
          compensationDetails:
            'Testing addition compensation benefits addition compensation benefits addition compensation benefits',
          collaborationSelected: true,
          showBudgetExtraDetails: true,
          productionCompanyContact: '232323123123',
          productionCompanyWebsite: 'testcompany@company.com',
        },
      },
      castingRolesRequirementDto: {
        castingRolesRequirementId: 478536,
        castingProjectDetailId: null,
        seekingTalentFrom: 'LOCAL',
        seekingTalentLocation: '',
        seekingTalentCountry: [],
        username: null,
        castingRoleDtos: [
          {
            castingRoleId: 478538,
            roleTitle: 'Fashion Designer',
            roleTitleType: 'Fashion Designers',
            roleDescription:
              'Fashio design requiredFashio design requiredFashio design requiredFashio design requiredFashio design required\nFashio design requiredFashio design required',
            roleSkillsGenres: ['Fashion Designing'],
            gender: 'Non-Binary',
            ethnicity: 'Hispanic',
            ageRangeFrom: 22,
            applicantsCount: 0,
            ageRangeTo: 28,
            languages: {
              language: [],
            },
            accessDialect: '',
            nudity: 'Partial',
            remoteOpportunity: true,
            portfolioMediaUrl: null,
            castingRolesRequirement: null,
            nonMonetaryBenefits: [],
            details: {
              jobTitle: 'Fashio design required ',
              minAmount: '100',
              expectedHours: '23',
              otherBenefits: '',
              requiredMedia: 'Audio,Video/Reel',
              currencySymbol: 'USD',
              amountRangeChecked: false,
              compensationDetails:
                'Testing a casting 2025Testing a casting 2025Testing a casting 2025\n\nTesting a casting 2025Testing a casting 2025Testing a casting 2025\n\nTesting a casting 2025Testing a casting 2025Testing a casting 2025',
              collaborationSelected: false,
              compensationBudgetDetailsAmount: 200,
            },
          },
        ],
        details: null,
      },
      cityCountry: ['Singapore,Singapore'],
      creator: false,
    },
    {
      castingProjectDetailDto: {
        castingProjectDetailId: 478505,
        projectTitle: 'Cast1',
        productionType: 'Modeling',
        genresType: ["Women's Wear"],
        productionCompanyName: 'Test0425',
        projectDescription: "Women's jewellery casting",
        anyContractDetails: '',
        attachFileUrl: [
          '478500/profile/PROFILE/a5879750-d8f0-4071-a1ad-96dcca1bc5c4_20250405083230426.jpeg',
        ],
        displayDateTime: '4 Months ago',
        unionMembershipStatus: ['ACTRA'],
        collaborators: null,
        invitedUsers: null,
        compensationBudgetDetailsType: 'Paid',
        compensationBudgetDetailsBase: 'Fixed Price',
        compensationBudgetDetailsAmount: 200,
        listingPostDateStr: '2025/04/06',
        listingPostDate: '2025-04-06T00:00:00.000+00:00',
        listingExpirationDateStr: '2025/05/07',
        listingExpirationDate: '2025-05-07T00:00:00.000+00:00',
        listingExpirationType: 'CUSTOM',
        userId: 478500,
        castingProjectStatus: 'POST',
        username: null,
        attachmentURL:
          '478500/profile/PROFILE/a5879750-d8f0-4071-a1ad-96dcca1bc5c4_20250405083230426.jpeg',
        nonMonetaryBenefits: [],
        details: {
          profileURL:
            'https://gs.media.stg.trendsapio.com/500x500/478500/profile/PROFILE/f085fd3d-6d0c-487a-adf3-5c1e742a05e2_20250429062729580.png',
        },
      },
      castingRolesRequirementDto: {
        castingRolesRequirementId: 478555,
        castingProjectDetailId: null,
        seekingTalentFrom: 'LOCAL',
        seekingTalentLocation: '',
        seekingTalentCountry: [],
        username: null,
        castingRoleDtos: [
          {
            castingRoleId: 478556,
            roleTitle: 'Test_Role_29_04_25_3',
            roleTitleType: 'Models',
            roleDescription: 'test role desc',
            roleSkillsGenres: ['Others', 'Fashion Designing'],
            gender: 'Female',
            ethnicity: '',
            ageRangeFrom: 18,
            applicantsCount: 0,
            ageRangeTo: 36,
            languages: {
              language: [
                {
                  language: 'English',
                  proficiency: 'Expert',
                },
              ],
            },
            accessDialect: '',
            nudity: '',
            remoteOpportunity: false,
            portfolioMediaUrl: null,
            castingRolesRequirement: null,
            nonMonetaryBenefits: [],
            details: {
              jobTitle: 'Test_title_29_04_25_3',
              minAmount: '',
              expectedHours: '',
              otherBenefits: '',
              requiredMedia: 'Photo/Image,Video/Reel',
              currencySymbol: '',
              amountRangeChecked: false,
              compensationDetails: '',
              collaborationSelected: false,
              compensationBudgetDetailsAmount: '',
            },
          },
        ],
        details: null,
      },
      cityCountry: [],
      creator: false,
    },
    {
      castingProjectDetailDto: {
        castingProjectDetailId: 478425,
        projectTitle: 'Commercial in Ft.Lauderdale',
        productionType: 'TV Commercials',
        genresType: ['Commerical ad', 'Advertisement'],
        productionCompanyName: 'Consilio',
        projectDescription:
          'Casting for a dramatic short film titled, "Waking Up," about a young man who has extreme difficulties getting out of bed in the morning.\nOn this morning, as he attempts to get out of bed, he’s faced with a battle against his two internal decisions: get out of bed, or don’t get out of bed. These two decisions appear as real people (labeled simply on script as DEVIL and ANGEL to make the distinction) who enter into his room and fight with him.',
        anyContractDetails: '',
        attachFileUrl: [
          'https://storage.googleapis.com/trendsobject-stg/300x300/10626/profile/PROFILE/22a272aa-fe1b-4289-bda6-65c1dc4c5702_20240505092137044.jpg',
        ],
        displayDateTime: '1 Year ago',
        unionMembershipStatus: ['Non Union'],
        collaborators: null,
        invitedUsers: null,
        compensationBudgetDetailsType: 'Paid',
        compensationBudgetDetailsBase: 'Monthly',
        compensationBudgetDetailsAmount: 500,
        listingPostDateStr: '2024/05/05',
        listingPostDate: '2024-05-05T00:00:00.000+00:00',
        listingExpirationDateStr: '2024/06/05',
        listingExpirationDate: '2024-06-05T00:00:00.000+00:00',
        listingExpirationType: '1 Month',
        userId: 10626,
        castingProjectStatus: 'POST',
        username: null,
        attachmentURL:
          '10626/profile/PROFILE/22a272aa-fe1b-4289-bda6-65c1dc4c5702_20240505092137044.jpg',
        nonMonetaryBenefits: [],
        details: {
          amount: '',
          minAmount: '100',
          expectedHours: '2',
          otherBenefits: '',
          currencySymbol: 'USD',
          amountRangeChecked: true,
          compensationDetails:
            'I plan to rehearse during the week of May 20th. If possible, I would love to rehearse earlier, but not required. Both rehearsal and production will be taking place in Philadelphia.',
          collaborationSelected: false,
          showBudgetExtraDetails: true,
          productionCompanyContact: 'Abhishek',
          productionCompanyWebsite: 'www.consilio.com',
        },
      },
      castingRolesRequirementDto: {
        castingRolesRequirementId: 478427,
        castingProjectDetailId: null,
        seekingTalentFrom: 'LOCAL',
        seekingTalentLocation: '',
        seekingTalentCountry: [],
        username: null,
        castingRoleDtos: [
          {
            castingRoleId: 478428,
            roleTitle: 'Emily',
            roleTitleType: 'Actors',
            roleDescription:
              "Emily is a vibrant, adventurous woman who thrives on new experiences. With a magnetic personality and an infectious enthusiasm for life, she embodies the spirit of exploration and discovery. Whether she's hiking through rugged terrain or trying exotic foods, Emily's zest for adventure is contagious.",
            roleSkillsGenres: ['Creative', 'Actor', 'High Energy'],
            gender: 'Female',
            ethnicity: 'Asian',
            ageRangeFrom: 30,
            applicantsCount: 0,
            ageRangeTo: 40,
            languages: {
              language: [
                {
                  language: 'English',
                  proficiency: 'Expert',
                },
              ],
            },
            accessDialect: 'Scottish',
            nudity: '',
            remoteOpportunity: false,
            portfolioMediaUrl: null,
            castingRolesRequirement: null,
            nonMonetaryBenefits: [],
            details: {
              jobTitle: 'Looking for an Actor for Lead Role',
              minAmount: '150',
              expectedHours: '4',
              otherBenefits: '',
              requiredMedia: 'Photo/Image,Video/Reel,Audio,Resume,Cover Letter',
              currencySymbol: 'USD',
              amountRangeChecked: true,
              compensationDetails:
                'I plan to rehearse during the week of May 20th. If possible, I would love to rehearse earlier, but not required. Both rehearsal and production will be taking place in Philadelphia.',
              collaborationSelected: false,
              compensationBudgetDetailsAmount: '300',
            },
          },
          {
            castingRoleId: 478429,
            roleTitle: 'Local Villager',
            roleTitleType: 'Actors',
            roleDescription:
              "The local villager is the heart and soul of the destination, warm, welcoming, and full of hospitality. They have a deep connection to their community and take pride in sharing their culture and traditions with visitors. The local villager is eager to make guests feel at home, offering genuine smiles and gestures of kindness. They're approachable and open-minded, with a curiosity about the world and a genuine interest in learning from others.",
            roleSkillsGenres: [
              'Charismatic and engaging personality',
              'Strong storytelling abilities',
              'Comfortable speaking in front of a camera',
              'Knowledge of the destination',
            ],
            gender: 'Male',
            ethnicity: 'Caucasian',
            ageRangeFrom: 20,
            applicantsCount: 0,
            ageRangeTo: 28,
            languages: {
              language: [],
            },
            accessDialect: 'Scottish',
            nudity: 'Partial',
            remoteOpportunity: false,
            portfolioMediaUrl: null,
            castingRolesRequirement: null,
            nonMonetaryBenefits: [478315],
            details: {
              jobTitle: 'Looking for an Actor for Local Villager (Male)',
              minAmount: '100',
              expectedHours: '2',
              otherBenefits:
                'Please note that the above range is *total compensation* including base salary and an equity stake in the company.',
              requiredMedia: 'Photo/Image,Video/Reel,Audio,Resume,Cover Letter',
              currencySymbol: 'USD',
              amountRangeChecked: true,
              compensationDetails:
                'I plan to rehearse during the week of May 20th. If possible, I would love to rehearse earlier, but not required. Both rehearsal and production will be taking place in Philadelphia.',
              collaborationSelected: true,
              compensationBudgetDetailsAmount: 500,
            },
          },
        ],
        details: null,
      },
      cityCountry: ['Los Angeles,United States'],
      creator: false,
    },
    {
      castingProjectDetailDto: {
        castingProjectDetailId: 478402,
        projectTitle: 'Testing a casting',
        productionType: 'Modeling',
        genresType: ['Kids Wear', "Men's Wear"],
        productionCompanyName: 'Test Portal22',
        projectDescription:
          'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
        anyContractDetails: '',
        attachFileUrl: [
          'https://storage.googleapis.com/trendsobject-stg/300x300/5380/profile/PROFILE/91fa7c53-c6be-476a-885a-e559cdd271b6_20240427061308191.jpg',
          'https://storage.googleapis.com/trendsobject-stg/300x300/5380/profile/PROFILE/e7ffc9cf-6072-4269-b7ab-8f49251de40a_20240427061308600.png',
        ],
        displayDateTime: '1 Year ago',
        unionMembershipStatus: ['AFM', 'AGVA'],
        collaborators: null,
        invitedUsers: null,
        compensationBudgetDetailsType: 'Paid',
        compensationBudgetDetailsBase: 'Bi-Weekly',
        compensationBudgetDetailsAmount: 200,
        listingPostDateStr: '2024/04/30',
        listingPostDate: '2024-04-30T00:00:00.000+00:00',
        listingExpirationDateStr: '2024/07/27',
        listingExpirationDate: '2024-07-27T00:00:00.000+00:00',
        listingExpirationType: 'CUSTOM',
        userId: 5380,
        castingProjectStatus: 'POST',
        username: null,
        attachmentURL:
          '5380/profile/PROFILE/91fa7c53-c6be-476a-885a-e559cdd271b6_20240427061308191.jpg,5380/profile/PROFILE/e7ffc9cf-6072-4269-b7ab-8f49251de40a_20240427061308600.png',
        nonMonetaryBenefits: [478309, 478315, 478313, 478312],
        details: {
          amount: '',
          minAmount: '100',
          expectedHours: '6',
          otherBenefits:
            "adfgashh jsfljkgas fdahsvjhdf askdjf asdlkjhfakj sfdlkjasgkh fdafvb asdnfbn  f'asbf. absdvfhjab sdfkjvaskj dfahjvbsd faadfgashh jsfljkgas fdahsvjhdf askdjf asdlkjhfakj sfdlkjasgkh fdafvb asdnfbn  f'asbf. absdvfhjab sdfkjvaskj dfahjvbsd faadfgashh jsfljkgas fdahsvjhdf askdjf asdlkjhfakj sfdlkjasgkh fdafvb asdnfbn ",
          currencySymbol: 'USD',
          amountRangeChecked: false,
          compensationDetails:
            "adfgashh jsfljkgas fdahsvjhdf askdjf asdlkjhfakj sfdlkjasgkh fdafvb asdnfbn \nf'asbf. absdvfhjab sdfkjvaskj dfahjvbsd faadfgashh jsfljkgas fdahsvjhdf askdjf asdlkjhfakj sfdlkjasgkh fdafvb asdnfbn \nf'asbf. absdvfhjab sdfkjvaskj dfahjvbsd faadfgashh jsfljkgas fdahsvjhdf askdjf asdlkjhfakj sfdlkjasgkh fdafvb asdnfbn \n",
          collaborationSelected: true,
          showBudgetExtraDetails: true,
          productionCompanyContact: '232323123123',
          productionCompanyWebsite: 'testcompany@company.com',
        },
      },
      castingRolesRequirementDto: {
        castingRolesRequirementId: 478406,
        castingProjectDetailId: null,
        seekingTalentFrom: 'LOCAL',
        seekingTalentLocation: '',
        seekingTalentCountry: [],
        username: null,
        castingRoleDtos: [
          {
            castingRoleId: 478408,
            roleTitle: 'Wanted A Model',
            roleTitleType: 'Models',
            roleDescription:
              'Looking for a modelakjsdhflas kdfja;lkjshdjlf kjah sldkfjhal sk;djkfna sigdfihlajsdfka;sjdf',
            roleSkillsGenres: ['Others', 'Fashion Designing'],
            gender: 'Male',
            ethnicity: 'Eastern European',
            ageRangeFrom: 20,
            applicantsCount: 0,
            ageRangeTo: 40,
            languages: {
              language: [
                {
                  language: 'English',
                  proficiency: 'Beginner',
                },
              ],
            },
            accessDialect: 'Scottish',
            nudity: 'Partial',
            remoteOpportunity: true,
            portfolioMediaUrl: null,
            castingRolesRequirement: null,
            nonMonetaryBenefits: [],
            details: {
              jobTitle: 'Looking for models ',
              minAmount: '100',
              expectedHours: '6',
              otherBenefits:
                "adfgashh jsfljkgas fdahsvjhdf askdjf asdlkjhfakj sfdlkjasgkh fdafvb asdnfbn  f'asbf. absdvfhjab sdfkjvaskj dfahjvbsd faadfgashh jsfljkgas fdahsvjhdf askdjf asdlkjhfakj sfdlkjasgkh fdafvb asdnfbn  f'asbf. absdvfhjab sdfkjvaskj dfahjvbsd faadfgashh jsfljkgas fdahsvjhdf askdjf asdlkjhfakj sfdlkjasgkh fdafvb asdnfbn ",
              requiredMedia: 'Photo/Image,Video/Reel,Audio,Resume,Cover Letter',
              currencySymbol: 'USD',
              amountRangeChecked: false,
              compensationDetails:
                "adfgashh jsfljkgas fdahsvjhdf askdjf asdlkjhfakj sfdlkjasgkh fdafvb asdnfbn \nf'asbf. absdvfhjab sdfkjvaskj dfahjvbsd faadfgashh jsfljkgas fdahsvjhdf askdjf asdlkjhfakj sfdlkjasgkh fdafvb asdnfbn \nf'asbf. absdvfhjab sdfkjvaskj dfahjvbsd faadfgashh jsfljkgas fdahsvjhdf askdjf asdlkjhfakj sfdlkjasgkh fdafvb asdnfbn \n",
              collaborationSelected: true,
              compensationBudgetDetailsAmount: 200,
            },
          },
          {
            castingRoleId: 478407,
            roleTitle: 'Modelling',
            roleTitleType: 'Models',
            roleDescription:
              'ASDfa sdiah dfiuahsdjlfkag sdlfgka jdfgjkhaASDfa sdiah dfiuahsdjlfkag sdlfgka jdfgjkhaASDfa sdiah dfiuahsdjlfkag sdlfgka jdfgjkha',
            roleSkillsGenres: ['Fashion Designing', 'Sewist'],
            gender: 'Male',
            ethnicity: 'Eastern European',
            ageRangeFrom: 23,
            applicantsCount: 0,
            ageRangeTo: 26,
            languages: {
              language: [
                {
                  language: 'English',
                  proficiency: 'Beginner',
                },
              ],
            },
            accessDialect: 'Yorkshire',
            nudity: 'Partial',
            remoteOpportunity: true,
            portfolioMediaUrl: null,
            castingRolesRequirement: null,
            nonMonetaryBenefits: [478309, 478315],
            details: {
              jobTitle: 'Modelling Modelling',
              minAmount: '100',
              expectedHours: '6',
              otherBenefits:
                "adfgashh jsfljkgas fdahsvjhdf askdjf asdlkjhfakj sfdlkjasgkh fdafvb asdnfbn  f'asbf. absdvfhjab sdfkjvaskj dfahjvbsd faadfgashh jsfljkgas fdahsvjhdf askdjf asdlkjhfakj sfdlkjasgkh fdafvb asdnfbn  f'asbf. absdvfhjab sdfkjvaskj dfahjvbsd faadfgashh jsfljkgas fdahsvjhdf askdjf asdlkjhfakj sfdlkjasgkh fdafvb asdnfbn ",
              requiredMedia: 'Video/Reel,Photo/Image,Audio,Resume,Cover Letter',
              currencySymbol: 'USD',
              amountRangeChecked: false,
              compensationDetails:
                "adfgashh jsfljkgas fdahsvjhdf askdjf asdlkjhfakj sfdlkjasgkh fdafvb asdnfbn \nf'asbf. absdvfhjab sdfkjvaskj dfahjvbsd faadfgashh jsfljkgas fdahsvjhdf askdjf asdlkjhfakj sfdlkjasgkh fdafvb asdnfbn \nf'asbf. absdvfhjab sdfkjvaskj dfahjvbsd faadfgashh jsfljkgas fdahsvjhdf askdjf asdlkjhfakj sfdlkjasgkh fdafvb asdnfbn \n",
              collaborationSelected: true,
              compensationBudgetDetailsAmount: 200,
            },
          },
        ],
        details: null,
      },
      cityCountry: ['Singapore,Singapore', 'Gurgaon,India'],
      creator: false,
    },
    {
      castingProjectDetailDto: {
        castingProjectDetailId: 478370,
        projectTitle: 'I Need Thee',
        productionType: 'Modeling',
        genresType: ['Kids Wear', "Men's Wear"],
        productionCompanyName: 'Trendsapio',
        projectDescription:
          'Casting an upcoming dramatic commercial advertisement for the popular mobile game "State of Survival." Synopsis: This advertisement aims to capture the intense, gripping essence of survival in a post-apocalyptic world. We\'re looking for actors who can bring a dynamic range of emotions and physicality to their roles. Casting an upcoming dramatic commercial advertisement for the popular mobile game "State of Survival." Synopsis: This advertisement aims to capture the intense, gripping essence of survival in a post-apocalyptic world. We\'re looking for actors who can bring a dynamic range of emotions and physicality to their roles. Casting an upcoming dramatic commercial advertisement for the popular mobile game "State of Survival." Synopsis: This advertisement aims to capture the intense, gripping essence of survival in a post-apocalyptic world. We\'re looking for actors who can bring a dynamic range of emotions and physicality to their roles. Casting an upcoming dramatic commercial advertisement for the popular mobile game "State of Survival." Synopsis: This advertisement aims to capture the intense, gripping essence of survival in a post-apocalyptic world. We\'re looking for actors who can bring a dynamic range of emotions and physicality to their roles.',
        anyContractDetails:
          'Total Pay: $100.00 for an estimated 6 hours of work (flat rate)',
        attachFileUrl: [
          'https://storage.googleapis.com/trendsobject-stg/300x300/478175/profile/PROFILE/30d710d5-f3b1-40f3-9298-46e2e66adee0_20240423122843463.webp',
          'https://storage.googleapis.com/trendsobject-stg/300x300/478175/profile/PROFILE/547a16b9-5e86-4b70-abd2-7c9036a43f45_20240423122843148.webp',
        ],
        displayDateTime: '1 Year ago',
        unionMembershipStatus: ['ACTRA', 'AFM'],
        collaborators: null,
        invitedUsers: null,
        compensationBudgetDetailsType: 'Paid',
        compensationBudgetDetailsBase: 'Bi-Weekly',
        compensationBudgetDetailsAmount: 97,
        listingPostDateStr: '2024/04/23',
        listingPostDate: '2024-04-23T00:00:00.000+00:00',
        listingExpirationDateStr: '2024/05/07',
        listingExpirationDate: '2024-05-07T00:00:00.000+00:00',
        listingExpirationType: '2 Weeks',
        userId: 478175,
        castingProjectStatus: 'POST',
        username: null,
        attachmentURL:
          '478175/profile/PROFILE/30d710d5-f3b1-40f3-9298-46e2e66adee0_20240423122843463.webp,478175/profile/PROFILE/547a16b9-5e86-4b70-abd2-7c9036a43f45_20240423122843148.webp',
        nonMonetaryBenefits: [],
        details: null,
      },
      castingRolesRequirementDto: {
        castingRolesRequirementId: 478372,
        castingProjectDetailId: null,
        seekingTalentFrom: null,
        seekingTalentLocation: null,
        seekingTalentCountry: [],
        username: null,
        castingRoleDtos: [
          {
            castingRoleId: 478373,
            roleTitle: 'Church Performance Attendees',
            roleTitleType: 'Actors',
            roleDescription:
              'Casting "Kevin’s Last Halloween," a feature film. A revolutionary, independent coming-of-age horror parody feature film that co-stars several of cinemas most iconic horror characters.',
            roleSkillsGenres: ['Sewist'],
            gender: 'Female',
            ethnicity: 'Asian',
            ageRangeFrom: 18,
            applicantsCount: 0,
            ageRangeTo: 30,
            languages: {
              language: [
                {
                  language: 'English',
                  proficiency: 'Beginner',
                },
              ],
            },
            accessDialect: 'Scottish',
            nudity: 'Partial',
            remoteOpportunity: true,
            portfolioMediaUrl: null,
            castingRolesRequirement: null,
            nonMonetaryBenefits: [],
            details: null,
          },
          {
            castingRoleId: 478395,
            roleTitle: 'School Teacher',
            roleTitleType: 'Actors',
            roleDescription: 'This role is for a school teacher in movie.',
            roleSkillsGenres: ['Others'],
            gender: 'Female',
            ethnicity: 'Pacific Islander',
            ageRangeFrom: 20,
            applicantsCount: 0,
            ageRangeTo: 40,
            languages: {
              language: [
                {
                  language: 'English',
                  proficiency: 'Expert',
                },
                {
                  language: 'French',
                  proficiency: 'Beginner',
                },
              ],
            },
            accessDialect: 'Scottish',
            nudity: 'Partial',
            remoteOpportunity: true,
            portfolioMediaUrl: null,
            castingRolesRequirement: null,
            nonMonetaryBenefits: [],
            details: null,
          },
        ],
        details: null,
      },
      cityCountry: ['Chandigarh,India'],
      creator: false,
    },
    {
      castingProjectDetailDto: {
        castingProjectDetailId: 9958,
        projectTitle: 'KateWalk New 2',
        productionType: 'Modeling',
        genresType: ['Kids Wear'],
        productionCompanyName: 'KateWalk Pd',
        projectDescription: 'dsdsa dasdas das dasd',
        anyContractDetails: 'dbd hjsad sdjhas dajds',
        attachFileUrl: null,
        displayDateTime: '2 Years ago',
        unionMembershipStatus: ['AGMA'],
        collaborators: null,
        invitedUsers: null,
        compensationBudgetDetailsType: 'Collaboration',
        compensationBudgetDetailsBase: '',
        compensationBudgetDetailsAmount: null,
        listingPostDateStr: '2023/03/22',
        listingPostDate: '2023-03-22T00:00:00.000+00:00',
        listingExpirationDateStr: '2023/04/22',
        listingExpirationDate: '2023-04-22T00:00:00.000+00:00',
        listingExpirationType: '1 Month',
        userId: 751,
        castingProjectStatus: 'POST',
        username: null,
        attachmentURL: null,
        nonMonetaryBenefits: [],
        details: null,
      },
      castingRolesRequirementDto: {
        castingRolesRequirementId: 9960,
        castingProjectDetailId: null,
        seekingTalentFrom: null,
        seekingTalentLocation: null,
        seekingTalentCountry: [],
        username: null,
        castingRoleDtos: [
          {
            castingRoleId: 9961,
            roleTitle: 'Actor',
            roleTitleType: 'Model',
            roleDescription: 'jbjhbs jhsabbd dasd',
            roleSkillsGenres: ['Fashion Designing'],
            gender: 'Female',
            ethnicity: 'Asian',
            ageRangeFrom: 20,
            applicantsCount: 1,
            ageRangeTo: 30,
            languages: {
              language: [
                {
                  language: 'English',
                  proficiency: 'Beginner',
                },
              ],
            },
            accessDialect: '',
            nudity: '',
            remoteOpportunity: false,
            portfolioMediaUrl: null,
            castingRolesRequirement: null,
            nonMonetaryBenefits: [],
            details: null,
          },
          {
            castingRoleId: 9962,
            roleTitle: 'dsdsd',
            roleTitleType: 'Model',
            roleDescription: 'dsajbdas jdhas dasdsad',
            roleSkillsGenres: ['Sewist'],
            gender: null,
            ethnicity: null,
            ageRangeFrom: 30,
            applicantsCount: 0,
            ageRangeTo: 40,
            languages: {
              language: [],
            },
            accessDialect: null,
            nudity: null,
            remoteOpportunity: false,
            portfolioMediaUrl: null,
            castingRolesRequirement: null,
            nonMonetaryBenefits: [],
            details: null,
          },
        ],
        details: null,
      },
      cityCountry: ['Pune,India'],
      creator: false,
    },
    {
      castingProjectDetailDto: {
        castingProjectDetailId: 9947,
        projectTitle: 'Testing',
        productionType: 'Modeling',
        genresType: ["Men's Wear"],
        productionCompanyName: 'Testing',
        projectDescription: '',
        anyContractDetails: '',
        attachFileUrl: null,
        displayDateTime: '2 Years ago',
        unionMembershipStatus: ['AFM'],
        collaborators: null,
        invitedUsers: null,
        compensationBudgetDetailsType: 'Paid',
        compensationBudgetDetailsBase: '',
        compensationBudgetDetailsAmount: null,
        listingPostDateStr: '2023/03/22',
        listingPostDate: '2023-03-22T00:00:00.000+00:00',
        listingExpirationDateStr: '2023/06/23',
        listingExpirationDate: '2023-06-23T00:00:00.000+00:00',
        listingExpirationType: 'CUSTOM',
        userId: 5373,
        castingProjectStatus: 'POST',
        username: null,
        attachmentURL: null,
        nonMonetaryBenefits: [],
        details: null,
      },
      castingRolesRequirementDto: {
        castingRolesRequirementId: 9949,
        castingProjectDetailId: null,
        seekingTalentFrom: null,
        seekingTalentLocation: null,
        seekingTalentCountry: [],
        username: null,
        castingRoleDtos: [
          {
            castingRoleId: 9950,
            roleTitle: 'Testing',
            roleTitleType: 'Model',
            roleDescription: '',
            roleSkillsGenres: ['Fashion Designing'],
            gender: '',
            ethnicity: '',
            ageRangeFrom: 17,
            applicantsCount: 1,
            ageRangeTo: 23,
            languages: {
              language: [],
            },
            accessDialect: '',
            nudity: '',
            remoteOpportunity: false,
            portfolioMediaUrl: null,
            castingRolesRequirement: null,
            nonMonetaryBenefits: [],
            details: null,
          },
        ],
        details: null,
      },
      cityCountry: ['Chicago,United States'],
      creator: false,
    },
    {
      castingProjectDetailDto: {
        castingProjectDetailId: 9938,
        projectTitle: 'Fashion & Fusion: The Style Showcase',
        productionType: 'Modeling',
        genresType: ['Kids Wear', "Men's Wear", "Women's Wear"],
        productionCompanyName: 'Test Company',
        projectDescription: '',
        anyContractDetails: '',
        attachFileUrl: [
          'https://storage.googleapis.com/trendsobject-stg/300x300/5373/profile/PROFILE/77ff1e0a-1b2b-4ea1-a141-31751fe0d5f2_20230324042412123.jpg',
          'https://storage.googleapis.com/trendsobject-stg/300x300/5373/profile/PROFILE/2b0ea559-6237-4c54-a4f6-437633bdb325_20230324042411778.jpg',
          'https://storage.googleapis.com/trendsobject-stg/300x300/5373/profile/PROFILE/a856195f-6cef-4f67-b099-274bc5cb3970_20230323061542939.jpg',
        ],
        displayDateTime: '2 Years ago',
        unionMembershipStatus: ['Non Union'],
        collaborators: null,
        invitedUsers: null,
        compensationBudgetDetailsType: 'Collaboration',
        compensationBudgetDetailsBase: '',
        compensationBudgetDetailsAmount: null,
        listingPostDateStr: '2023/03/24',
        listingPostDate: '2023-03-24T00:00:00.000+00:00',
        listingExpirationDateStr: '2023/04/24',
        listingExpirationDate: '2023-04-24T00:00:00.000+00:00',
        listingExpirationType: '1 Month',
        userId: 5373,
        castingProjectStatus: 'POST',
        username: null,
        attachmentURL:
          '5373/profile/PROFILE/77ff1e0a-1b2b-4ea1-a141-31751fe0d5f2_20230324042412123.jpg,5373/profile/PROFILE/2b0ea559-6237-4c54-a4f6-437633bdb325_20230324042411778.jpg,5373/profile/PROFILE/a856195f-6cef-4f67-b099-274bc5cb3970_20230323061542939.jpg',
        nonMonetaryBenefits: [],
        details: null,
      },
      castingRolesRequirementDto: {
        castingRolesRequirementId: 9940,
        castingProjectDetailId: null,
        seekingTalentFrom: null,
        seekingTalentLocation: null,
        seekingTalentCountry: [],
        username: null,
        castingRoleDtos: [
          {
            castingRoleId: 9967,
            roleTitle: ' Carla',
            roleTitleType: 'Model',
            roleDescription:
              "She is the other protagonist and girlfriend of Rashon. She's laid back, chill, and tends to go with the flow. Note: must be comfortable with kissing and minor stunts such as running and falling.",
            roleSkillsGenres: ['Others', 'Fashion Designing'],
            gender: 'Female',
            ethnicity: 'Eastern European',
            ageRangeFrom: 18,
            applicantsCount: 1,
            ageRangeTo: 100,
            languages: {
              language: [
                {
                  language: 'English',
                  proficiency: 'Beginner',
                },
                {
                  language: 'French',
                  proficiency: 'Expert',
                },
              ],
            },
            accessDialect: 'Scottish',
            nudity: 'Partial',
            remoteOpportunity: true,
            portfolioMediaUrl: null,
            castingRolesRequirement: null,
            nonMonetaryBenefits: [],
            details: null,
          },
          {
            castingRoleId: 9941,
            roleTitle: ' Rashon',
            roleTitleType: 'Model',
            roleDescription:
              "He is the main protagonist and boyfriend of Carla. He's energetic and always ready for the next step. Note: must be comfortable with kissing and minor stunts such as running and falling.",
            roleSkillsGenres: ['Others', 'Fashion Designing', 'Sewist'],
            gender: 'Non-Binary',
            ethnicity: '',
            ageRangeFrom: 18,
            applicantsCount: 3,
            ageRangeTo: 40,
            languages: {
              language: [
                {
                  language: 'English',
                  proficiency: 'Expert',
                },
                {
                  language: 'French',
                  proficiency: 'Beginner',
                },
              ],
            },
            accessDialect: 'Scottish',
            nudity: 'Partial',
            remoteOpportunity: true,
            portfolioMediaUrl: null,
            castingRolesRequirement: null,
            nonMonetaryBenefits: [],
            details: null,
          },
        ],
        details: null,
      },
      cityCountry: [
        'Chicago,United States',
        'Sahibzada Ajit Singh Nagar,India',
        'Chandigarh,India',
      ],
      creator: false,
    },
  ],
  totalCount: 32,
};

export default function CastingList() {
  const { data: dummy, isLoading } = useCastingByFilterForLanding();

  console.log({ dummy });
  const DefaultImage = () => {
    return (
      <svg
        width="56"
        height="62"
        viewBox="0 0 56 62"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-32 w-32 rounded-lg bg-gray-200 p-4">
        <path
          d="M32.8613 60.6536C32.9059 55.034 31.3493 49.7814 29.372 44.951C27.5937 48.8589 26.1871 52.8114 25.8868 57.441L23.0274 56.1245C23.6017 50.5349 25.6254 45.8291 27.8004 41.3491C27.2554 40.1608 26.7024 39.0018 26.1616 37.8743C24.098 33.5701 23.2013 29.473 23.3914 25.8051C19.8321 25.985 16.2833 25.2898 13.0665 23.7821C10.0499 22.2769 7.50023 20.003 5.684 17.1983C2.61294 12.6031 1.47804 7.22352 0.84 4.19773C0.766128 3.84943 0.698809 3.53157 0.636852 3.25059L0 0.387518L18.1613 8.63136C21.9619 10.1591 25.4792 12.2941 28.5707 14.9499C29.6932 13.8344 31.07 12.998 32.5872 12.51C35.2609 11.5863 41.0516 12.5259 46.3591 20.9676C46.4914 21.0653 46.6325 21.1696 46.7803 21.2795C49.242 23.1048 53.714 26.4947 54.8169 27.6127C51.9123 25.9597 48.775 24.7378 45.5066 23.987C42.7572 23.419 37.8763 22.5474 36.1892 24.7837C36.1892 33.0373 32.8023 37.858 32.8023 37.858C32.3687 38.7606 31.9314 39.6462 31.4993 40.5237C31.3544 40.8161 31.2104 41.1088 31.0675 41.4018C33.7191 47.3569 36.1617 54.3456 35.7852 62L32.8613 60.6536ZM45.3124 14.7913C46.6289 13.3001 47.78 11.6753 48.7462 9.94436C49.783 8.12006 50.6938 6.22932 51.4724 4.28495C50.8587 4.46056 50.2154 4.65315 49.5559 4.85276C45.5394 6.06624 41.254 7.52442 39.098 8.70805C38.5786 8.99312 37.9894 9.33966 37.362 9.7465C35.8578 9.32258 34.2743 9.24446 32.7343 9.51819C34.2545 8.24115 35.8996 7.11523 37.6457 6.15697C41.0337 4.29665 48.381 2.09857 52.6817 0.896794C54.6644 0.342444 56 0 56 0C55.7358 1.11301 55.4089 2.21072 55.0207 3.28806C53.5908 7.36694 50.8778 13.2201 47.2414 17.0502C46.6403 16.2633 45.9959 15.5092 45.3111 14.7913H45.3124Z"
          fill="white"
          fillOpacity="0.3"
        />
      </svg>
    );
  };

  return (
    <div className="mt-4">
      {/* Showing Count */}
      <p className="mb-4">
        Showing{' '}
        <span className="font-semibold">
          {data.castingSearchResultDtoList.length}
        </span>{' '}
        of <span className="font-semibold">{data.totalCount}</span> results
      </p>

      {/* Card List */}
      <div className="space-y-4">
        {data.castingSearchResultDtoList.map((item) => {
          const project = item.castingProjectDetailDto;
          return (
            <div
              key={project.castingProjectDetailId}
              className="rounded-[8px] border bg-white p-5 dark:border-0 dark:bg-[#242526] dark:shadow-[0_1px_2px_rgba(0,0,0,0.2)]">
              <div className="grid min-h-[120px] grid-cols-1 gap-4 sm:grid-cols-12">
                {/* Image */}
                <div className="sm:col-span-2">
                  {project.attachFileUrl?.[0] ? (
                    <img
                      src={project.attachFileUrl[0]}
                      alt={project.projectTitle}
                      className="h-[200px] w-full rounded-lg object-cover sm:h-[280px]"
                    />
                  ) : (
                    <DefaultImage />
                  )}
                </div>

                {/* Project Details */}
                <div className="dark:border-[#343a40] sm:col-span-7 sm:border-r sm:p-3">
                  <div className="mb-2 flex flex-wrap gap-2 uppercase">
                    <Tag>{project.productionType}</Tag>
                    <Tag>{project.compensationBudgetDetailsType}</Tag>
                    {project.unionMembershipStatus.map((status, idx) => (
                      <Tag key={idx}>{status}</Tag>
                    ))}
                  </div>

                  <div className="mt-5 flex flex-col gap-3">
                    <div>
                      <h2 className="text-lg font-bold">
                        {project.projectTitle}
                      </h2>
                    </div>
                    <div>
                      <ExpandableText
                        text={project.projectDescription}
                        maxWords={100}
                      />
                    </div>
                    <div>
                      {item.cityCountry && item.cityCountry.length > 0 && (
                        <p className="mt-1 text-sm">
                          Seeking talent from {item.cityCountry.join(', ')}
                        </p>
                      )}
                    </div>

                    <div>
                      <div className="flex flex-wrap items-center gap-4">
                        <Button height="38px">View Casting</Button>
                        <span className="text-sm">
                          Expires:{' '}
                          {new Date(
                            project.listingExpirationDateStr,
                          ).toDateString()}
                        </span>
                      </div>
                    </div>

                    <div>
                      <div className="mx-auto mt-5 flex max-w-[1200px] border-t border-[#ced0d4] dark:border-[#343a40]"></div>
                    </div>

                    <div>
                      <div className="flex flex-wrap items-center gap-4">
                        <span className="text-sm font-semibold">
                          Posted by:{' '}
                          <span className="text-sm">
                            {project.productionCompanyName}
                          </span>
                        </span>

                        <div>
                          <img
                            src={project.details?.profileURL}
                            alt={project.projectTitle}
                            className="h-10 w-10 rounded-full border-2 border-gray-300 object-cover shadow-sm"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Role Info */}
                <div className="sm:col-span-3">
                  <div className="flex flex-col items-start justify-center gap-2">
                    <h3 className="font-normal">Test_Role_12_05_25</h3>
                    <p className="text-xs text-gray-600 dark:text-white">
                      Models, Male, 18 - 30
                    </p>

                    <div>
                      <Button variant="secondary" height="30px">
                        Apply
                      </Button>
                    </div>
                    <a href="#" className="mt-2 text-sm underline">
                      View All
                    </a>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

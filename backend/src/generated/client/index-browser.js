
Object.defineProperty(exports, "__esModule", { value: true });

const {
  Decimal,
  objectEnumValues,
  makeStrictEnum,
  Public,
  getRuntime,
  skip
} = require('./runtime/index-browser.js')


const Prisma = {}

exports.Prisma = Prisma
exports.$Enums = {}

/**
 * Prisma Client JS version: 5.22.0
 * Query Engine version: 605197351a3c8bdd595af2d2a9bc3025bca48ea2
 */
Prisma.prismaVersion = {
  client: "5.22.0",
  engine: "605197351a3c8bdd595af2d2a9bc3025bca48ea2"
}

Prisma.PrismaClientKnownRequestError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`PrismaClientKnownRequestError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)};
Prisma.PrismaClientUnknownRequestError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`PrismaClientUnknownRequestError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.PrismaClientRustPanicError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`PrismaClientRustPanicError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.PrismaClientInitializationError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`PrismaClientInitializationError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.PrismaClientValidationError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`PrismaClientValidationError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.NotFoundError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`NotFoundError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.Decimal = Decimal

/**
 * Re-export of sql-template-tag
 */
Prisma.sql = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`sqltag is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.empty = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`empty is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.join = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`join is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.raw = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`raw is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.validator = Public.validator

/**
* Extensions
*/
Prisma.getExtensionContext = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`Extensions.getExtensionContext is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.defineExtension = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`Extensions.defineExtension is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}

/**
 * Shorthand utilities for JSON filtering
 */
Prisma.DbNull = objectEnumValues.instances.DbNull
Prisma.JsonNull = objectEnumValues.instances.JsonNull
Prisma.AnyNull = objectEnumValues.instances.AnyNull

Prisma.NullTypes = {
  DbNull: objectEnumValues.classes.DbNull,
  JsonNull: objectEnumValues.classes.JsonNull,
  AnyNull: objectEnumValues.classes.AnyNull
}



/**
 * Enums
 */

exports.Prisma.TransactionIsolationLevel = makeStrictEnum({
  ReadUncommitted: 'ReadUncommitted',
  ReadCommitted: 'ReadCommitted',
  RepeatableRead: 'RepeatableRead',
  Serializable: 'Serializable'
});

exports.Prisma.UserScalarFieldEnum = {
  id: 'id',
  name: 'name',
  email: 'email',
  password: 'password',
  phone: 'phone',
  registeredAt: 'registeredAt',
  isEmailVerified: 'isEmailVerified'
};

exports.Prisma.OtpVerificationScalarFieldEnum = {
  id: 'id',
  email: 'email',
  otp: 'otp',
  purpose: 'purpose',
  expiresAt: 'expiresAt',
  createdAt: 'createdAt'
};

exports.Prisma.DonationScalarFieldEnum = {
  id: 'id',
  payment_id: 'payment_id',
  order_id: 'order_id',
  amount: 'amount',
  campaignTitle: 'campaignTitle',
  campaignId: 'campaignId',
  email: 'email',
  donorName: 'donorName',
  source: 'source',
  date: 'date'
};

exports.Prisma.SlideScalarFieldEnum = {
  id: 'id',
  title: 'title',
  text: 'text',
  image: 'image',
  campaignId: 'campaignId',
  btnText: 'btnText'
};

exports.Prisma.MonthlyMissionScalarFieldEnum = {
  id: 'id',
  title: 'title',
  text: 'text',
  raised: 'raised',
  target: 'target',
  campaignId: 'campaignId',
  image: 'image'
};

exports.Prisma.FundraiserScalarFieldEnum = {
  id: 'id',
  title: 'title',
  text: 'text',
  image: 'image',
  raised: 'raised',
  target: 'target',
  donors: 'donors',
  daysLeft: 'daysLeft',
  campaignId: 'campaignId'
};

exports.Prisma.CauseScalarFieldEnum = {
  id: 'id',
  slug: 'slug',
  title: 'title',
  category: 'category',
  price: 'price',
  unit: 'unit',
  description: 'description',
  whatIsGiven: 'whatIsGiven',
  sliderImages: 'sliderImages',
  gridImages: 'gridImages'
};

exports.Prisma.BeneficiaryAnalyticsScalarFieldEnum = {
  id: 'id',
  projectsSupported: 'projectsSupported',
  beneficiariesHelped: 'beneficiariesHelped',
  familiesSupported: 'familiesSupported',
  childrenEducated: 'childrenEducated',
  patientsTreated: 'patientsTreated',
  mealsServed: 'mealsServed',
  treesPlanted: 'treesPlanted',
  animalsRescued: 'animalsRescued',
  scholarshipsGiven: 'scholarshipsGiven',
  womenEmpowered: 'womenEmpowered',
  updatedAt: 'updatedAt'
};

exports.Prisma.FinancialDashboardScalarFieldEnum = {
  id: 'id',
  fundsCollected: 'fundsCollected',
  platformFee: 'platformFee',
  gatewayCharges: 'gatewayCharges',
  refunds: 'refunds',
  pendingSettlements: 'pendingSettlements',
  completedSettlements: 'completedSettlements',
  withdrawals: 'withdrawals',
  netAmount: 'netAmount',
  taxReceipts: 'taxReceipts',
  receipts80G: 'receipts80G',
  receiptsCSR: 'receiptsCSR',
  updatedAt: 'updatedAt'
};

exports.Prisma.TrafficAnalyticsScalarFieldEnum = {
  id: 'id',
  visitorsToday: 'visitorsToday',
  uniqueVisitors: 'uniqueVisitors',
  returningVisitors: 'returningVisitors',
  bounceRate: 'bounceRate',
  sessionDuration: 'sessionDuration',
  organic: 'organic',
  googleAds: 'googleAds',
  facebook: 'facebook',
  instagram: 'instagram',
  whatsapp: 'whatsapp',
  linkedin: 'linkedin',
  direct: 'direct',
  email: 'email',
  updatedAt: 'updatedAt'
};

exports.Prisma.VolunteerDashboardScalarFieldEnum = {
  id: 'id',
  activeVolunteers: 'activeVolunteers',
  newVolunteers: 'newVolunteers',
  volunteerHours: 'volunteerHours',
  eventsCompleted: 'eventsCompleted',
  tasksPending: 'tasksPending',
  volunteerRating: 'volunteerRating',
  updatedAt: 'updatedAt'
};

exports.Prisma.VolunteerScalarFieldEnum = {
  id: 'id',
  name: 'name',
  email: 'email',
  phone: 'phone',
  skills: 'skills',
  joinedAt: 'joinedAt'
};

exports.Prisma.BlogPostScalarFieldEnum = {
  id: 'id',
  slug: 'slug',
  title: 'title',
  date: 'date',
  author: 'author',
  image: 'image',
  excerpt: 'excerpt',
  campaignId: 'campaignId',
  campaignTitle: 'campaignTitle',
  content: 'content'
};

exports.Prisma.FAQScalarFieldEnum = {
  id: 'id',
  question: 'question',
  answer: 'answer'
};

exports.Prisma.PartnerScalarFieldEnum = {
  id: 'id',
  name: 'name',
  image: 'image'
};

exports.Prisma.FundingRequestScalarFieldEnum = {
  id: 'id',
  organization: 'organization',
  contactPhone: 'contactPhone',
  email: 'email',
  description: 'description',
  createdAt: 'createdAt'
};

exports.Prisma.SortOrder = {
  asc: 'asc',
  desc: 'desc'
};

exports.Prisma.QueryMode = {
  default: 'default',
  insensitive: 'insensitive'
};


exports.Prisma.ModelName = {
  User: 'User',
  OtpVerification: 'OtpVerification',
  Donation: 'Donation',
  Slide: 'Slide',
  MonthlyMission: 'MonthlyMission',
  Fundraiser: 'Fundraiser',
  Cause: 'Cause',
  BeneficiaryAnalytics: 'BeneficiaryAnalytics',
  FinancialDashboard: 'FinancialDashboard',
  TrafficAnalytics: 'TrafficAnalytics',
  VolunteerDashboard: 'VolunteerDashboard',
  Volunteer: 'Volunteer',
  BlogPost: 'BlogPost',
  FAQ: 'FAQ',
  Partner: 'Partner',
  FundingRequest: 'FundingRequest'
};

/**
 * This is a stub Prisma Client that will error at runtime if called.
 */
class PrismaClient {
  constructor() {
    return new Proxy(this, {
      get(target, prop) {
        let message
        const runtime = getRuntime()
        if (runtime.isEdge) {
          message = `PrismaClient is not configured to run in ${runtime.prettyName}. In order to run Prisma Client on edge runtime, either:
- Use Prisma Accelerate: https://pris.ly/d/accelerate
- Use Driver Adapters: https://pris.ly/d/driver-adapters
`;
        } else {
          message = 'PrismaClient is unable to run in this browser environment, or has been bundled for the browser (running in `' + runtime.prettyName + '`).'
        }
        
        message += `
If this is unexpected, please open an issue: https://pris.ly/prisma-prisma-bug-report`

        throw new Error(message)
      }
    })
  }
}

exports.PrismaClient = PrismaClient

Object.assign(exports, Prisma)

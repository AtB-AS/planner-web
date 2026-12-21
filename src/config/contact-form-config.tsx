import type { ContactFormConfig } from '@mrfylke/contact-form';
import { buildEnabledPageIds } from '@mrfylke/contact-form';
import { adaptAtbTheme } from '@mrfylke/contact-form/config';
import { theme } from '@atb/modules/theme';
import { byOrg } from '@atb/modules/org-data';
import { translations } from '@atb/translations/contact-form';
import CompanyContent from '@atb/page-modules/contact/company';
import { CompanyText } from '@atb/page-modules/contact/company/text.ts';
import { atbLostPropertyModes } from '@atb/page-modules/contact/lost-property/modes';

const contactFormTheme = adaptAtbTheme(theme);

export const contactFormConfig: ContactFormConfig = {
  theme: contactFormTheme,
  features: {
    includeOtherTicketTypeSelector: true,
    includeCustomerNumberAndPurchasePlatformInAppTicketRefund: true,
    addressInAppTicketRefund: byOrg({ atb: 'excluded' }),
    enableRequiredLineInServiceOffering: true,
    includeOrderIdInOtherTicketRefund: true,
    includeAmountInOtherTicketRefund: byOrg({ atb: false }) ?? true,
    includeAmountInRefundTaxi: byOrg({ atb: false }) ?? true,
    includePhoneNumberInPriceAndTravelSuggestion: byOrg({ atb: true }),
    enableRequiredReceiptAttachmentInOtherTicketRefund: true,
    enableIdentificationAttachmentInOtherTicketRefund: byOrg({ atb: true }),
    customerNumberInFeeComplaint: byOrg({ atb: 'optional' }),
    bankAccountInFeeComplaint: byOrg({ atb: 'optional' }),
    departureInFeeComplaint: byOrg({ atb: 'optional' }),
    travelCardNumberInOtherTicketRefund: byOrg({ atb: 'optional' }),
    enableInternationalBankAccountInTravelGuarantee: byOrg({ atb: false }),
    enablePrePurchasedTicketRefundInTravelGuarantee: byOrg({ atb: true }),
  },
  pages: {
    enabledPageIds:
      byOrg({
        fram: buildEnabledPageIds([
          'ticket-control',
          'refund',
          'means-of-transport',
          'ticketing',
          'lost-property-external',
          'group-travel',
          'journey-info',
        ]),
        atb: buildEnabledPageIds([
          'ticket-control',
          'refund',
          'means-of-transport',
          'ticketing',
          'lost-property',
          'extra-company',
          'journey-info',
        ]),
      }) ??
      buildEnabledPageIds([
        'ticket-control',
        'refund',
        'means-of-transport',
        'ticketing',
        'lost-property',
        'group-travel',
        'journey-info',
      ]),
    extraPages: byOrg({
      atb: [
        {
          id: 'extra-company',
          title: CompanyText.title,
          slug: 'company',
          icon: 'places/City',
          Component: CompanyContent,
        },
      ],
    }),
  },
  validation: {
    travelCardNumberLengths: byOrg({ atb: [16] }),
    feeNumberLengths: byOrg({ atb: [5, 6] }),
  },
  transportModes: byOrg({
    atb: ['bus', 'tram', 'expressboat', 'ferry'],
  }),
  formSchemaOverrides: byOrg({
    fram: {
      refund: {
        enabledFormCategories: [
          'refundOfTicket',
          'refundAndTravelGuarantee',
          'residualValueOnTravelCard',
        ],
      },
    },
    atb: {
      ticketControl: {
        enabledFormTypes: ['feeComplaint', 'feedback'],
      },
      refund: {
        enabledFormCategories: [
          'refundOfTicket',
          'refundAndTravelGuarantee',
          'residualValueOnTravelCard',
        ],
        enabledPurchasePlatforms: ['framApp', 'framWeb', 'sms'],
      },
      ticketing: {
        enabledAppForms: [
          'appTicketing',
          'appTravelSuggestion',
          'appAccount',
          'appOther',
        ],
        enabledWebshopForms: [
          'webshopTicketing',
          'webshopAccount',
          'webshopOther',
        ],
      },
      lostProperty: { modes: atbLostPropertyModes },
    },
  }),
  translations,
};

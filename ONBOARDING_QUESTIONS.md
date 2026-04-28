# Medical Expert Onboarding Form - Questions & Fields Reference

This document provides a comprehensive reference for all questions, fields, and multiple-choice options in the Medical Expert Onboarding application.

---

## Table of Contents
1. [Step 1: Personal Information](#step-1-personal-information)
2. [Step 2: Professional Credentials](#step-2-professional-credentials)
3. [Step 3: Education & Experience](#step-3-education--experience)
4. [Step 4: Specialization & Practice](#step-4-specialization--practice)
5. [Step 5: Pricing & Availability](#step-5-pricing--availability)
6. [Step 6: Legal & Compliance](#step-6-legal--compliance)
7. [Step 7: Account Setup & Verification](#step-7-account-setup--verification)
8. [Step 8: Application Complete](#step-8-application-complete)

---

## Step 1: Personal Information

### Fields

#### 1. Profile Photo (Optional)
- **Type**: File Upload
- **Format**: Image files (jpg, png, etc.)
- **Requirements**: 
  - Professional headshot recommended
  - Minimum size: 200x200px
  - Maximum size: 5MB
- **Actions**: Choose Profile Photo, Remove Photo

#### 2. First Name *
- **Type**: Text Input
- **Required**: Yes
- **Placeholder**: "John"

#### 3. Last Name *
- **Type**: Text Input
- **Required**: Yes
- **Placeholder**: "Doe"

#### 4. Email Address *
- **Type**: Email Input
- **Required**: Yes
- **Validation**: Must be valid email format
- **Placeholder**: "john.doe@example.com"

#### 5. Phone Number *
- **Type**: Tel Input
- **Required**: Yes
- **Placeholder**: "(555) 123-4567"

---

## Step 2: Professional Credentials

### Fields

#### 1. Professional Role *
- **Type**: Dropdown Select
- **Required**: Yes
- **Options**:
  - Physician (MD/DO)
  - Registered Nurse (RN)
  - Nurse Practitioner (NP)
  - Physician Assistant (PA-C)
  - Clinical Nurse Specialist (CNS)
  - Certified Registered Nurse Anesthetist (CRNA)
  - Licensed Practical Nurse (LPN)
  - Licensed Vocational Nurse (LVN)
  - Pharmacist
  - Physical Therapist
  - Occupational Therapist
  - Mental Health Counselor
  - Social Worker
  - Other Healthcare Professional

#### 2. License Type *
- **Type**: Text Input
- **Required**: Yes
- **Info**: Enter your specific license type or credential (e.g., RN, MD, PA-C, NP, LPN)
- **Placeholder**: "e.g., RN, MD, PA-C, NP, LPN"

#### 3. License Number *
- **Type**: Text Input
- **Required**: Yes
- **Placeholder**: "Enter your professional license number"

#### 4. Select all states where you can practice *
- **Type**: Multi-Select Checkboxes
- **Required**: Yes (at least one)
- **Info**: Select all states and territories where you hold an active license. Include all if you have multi-state licensure.
- **Options**: (58 total)
  - Alabama
  - Alaska
  - Arizona
  - Arkansas
  - California
  - Colorado
  - Connecticut
  - Delaware
  - Florida
  - Georgia
  - Hawaii
  - Idaho
  - Illinois
  - Indiana
  - Iowa
  - Kansas
  - Kentucky
  - Louisiana
  - Maine
  - Maryland
  - Massachusetts
  - Michigan
  - Minnesota
  - Mississippi
  - Missouri
  - Montana
  - Nebraska
  - Nevada
  - New Hampshire
  - New Jersey
  - New Mexico
  - New York
  - North Carolina
  - North Dakota
  - Ohio
  - Oklahoma
  - Oregon
  - Pennsylvania
  - Rhode Island
  - South Carolina
  - South Dakota
  - Tennessee
  - Texas
  - Utah
  - Vermont
  - Virginia
  - Washington
  - West Virginia
  - Wisconsin
  - Wyoming
  - District of Columbia
  - Puerto Rico
  - U.S. Virgin Islands
  - Guam
  - American Samoa
  - Northern Mariana Islands
  - Other

#### 5. Please Specify Other State/Territory * (Conditional)
- **Type**: Text Input
- **Required**: Yes (if "Other" is selected above)
- **Placeholder**: "Enter state/territory name"

#### 6. NPI Number (if applicable)
- **Type**: Number Input
- **Required**: No
- **Info**: Required for physicians and some advanced practice providers. Enter your 10-digit National Provider Identifier.
- **Validation**: Must be exactly 10 digits
- **Placeholder**: "10-digit NPI number"
- **Max Length**: 10 digits

#### 7. Certification Status *
- **Type**: Dropdown Select
- **Required**: Yes
- **Options**:
  - Board Certified
  - Board Eligible
  - Specialty Certified
  - Nationally Certified
  - State Licensed Only
  - Other

#### 8. Certification Details (Optional)
- **Type**: Textarea
- **Required**: No
- **Info**: List any relevant certifying boards or organizations (e.g., American Board of Internal Medicine, ANCC Family Nurse Practitioner, NCCPA Certified)
- **Placeholder**: "e.g., American Board of Internal Medicine, ANCC Family Nurse Practitioner, NCCPA Certified"
- **Rows**: 3

---

## Step 3: Education & Experience

### Fields

#### 1. Professional School/Training Program *
- **Type**: Text Input
- **Required**: Yes
- **Info**: Name of the medical school, nursing school, or professional training program you attended
- **Placeholder**: "e.g., Johns Hopkins School of Medicine"

#### 2. Graduation Year *
- **Type**: Number Input
- **Required**: Yes
- **Validation**: Between 1950 and current year
- **Placeholder**: "YYYY"
- **Min**: 1950
- **Max**: Current year

#### 3. Residency/Clinical Training (if applicable)
- **Type**: Textarea
- **Required**: No
- **Info**: Provide details about your residency program or advanced clinical training
- **Placeholder**: "e.g., Internal Medicine Residency at Mayo Clinic, 2018-2021"
- **Rows**: 3

#### 4. Fellowships/Additional Training (Optional)
- **Type**: Textarea
- **Required**: No
- **Info**: List any fellowship programs, certifications, or specialized training you've completed
- **Placeholder**: "e.g., Cardiology Fellowship at Cleveland Clinic"
- **Rows**: 3

---

## Step 4: Specialization & Practice

### Fields

#### 1. Primary Specialty(ies) *
- **Type**: Multi-Select Checkboxes
- **Required**: Yes (at least one)
- **Info**: Select all your primary areas of medical practice or specialization
- **Options**: (34 total)
  - Allergy and Immunology
  - Anesthesiology
  - Cardiology
  - Dermatology
  - Emergency Medicine
  - Endocrinology
  - Family Medicine
  - Gastroenterology
  - General Surgery
  - Geriatrics
  - Hematology
  - Infectious Disease
  - Internal Medicine
  - Nephrology
  - Neurology
  - Obstetrics and Gynecology
  - Oncology
  - Ophthalmology
  - Orthopedic Surgery
  - Otolaryngology (ENT)
  - Pediatrics
  - Physical Medicine and Rehabilitation
  - Plastic Surgery
  - Psychiatry
  - Pulmonology
  - Radiology
  - Rheumatology
  - Urology
  - Critical Care
  - Pain Management
  - Wound Care
  - Home Health
  - Public Health
  - Other

#### 2. Please Specify Other Specialty * (Conditional)
- **Type**: Text Input
- **Required**: Yes (if "Other" is selected above)
- **Placeholder**: "Enter specialty name"

#### 3. Years in Practice *
- **Type**: Number Input
- **Required**: Yes
- **Placeholder**: "e.g., 10"
- **Min**: 0
- **Max**: 70

#### 4. Practice Type *
- **Type**: Dropdown Select
- **Required**: Yes
- **Options**:
  - Hospital
  - Private Practice
  - Academic Medical Center
  - Outpatient Clinic
  - Telehealth
  - Urgent Care
  - Home Health
  - Long-term Care Facility
  - Other

#### 5. Hospital/Clinic Affiliations (Optional)
- **Type**: Textarea
- **Required**: No
- **Info**: List any hospitals, clinics, or healthcare facilities you're affiliated with
- **Placeholder**: "e.g., Massachusetts General Hospital, Boston Medical Center"
- **Rows**: 3

---

## Step 5: Pricing & Availability

### Section A: Consultation Types *

#### Consultation Methods (Multi-Select)
- **Type**: Checkboxes
- **Required**: Yes (at least one)
- **Options**:
  1. **Video Consultation**
     - Description: Offer virtual face-to-face consultations via video call
  2. **Phone Consultation**
     - Description: Offer phone-only consultations

### Section B: Consultation Rates

#### Video Consultation Rates (if Video selected)
All rates required if video consultation is selected:

1. **15-Minute Rate ***
   - **Type**: Number Input (Currency)
   - **Placeholder**: "$50"
   - **Info**: Your rate for a 15-minute video consultation

2. **30-Minute Rate ***
   - **Type**: Number Input (Currency)
   - **Placeholder**: "$100"
   - **Info**: Your rate for a 30-minute video consultation

3. **45-Minute Rate ***
   - **Type**: Number Input (Currency)
   - **Placeholder**: "$150"
   - **Info**: Your rate for a 45-minute video consultation

4. **60-Minute Rate ***
   - **Type**: Number Input (Currency)
   - **Placeholder**: "$200"
   - **Info**: Your rate for a 60-minute video consultation

#### Phone Consultation Rates (if Phone selected)
All rates required if phone consultation is selected:

1. **15-Minute Rate ***
   - **Type**: Number Input (Currency)
   - **Placeholder**: "$40"
   - **Info**: Your rate for a 15-minute phone consultation

2. **30-Minute Rate ***
   - **Type**: Number Input (Currency)
   - **Placeholder**: "$80"
   - **Info**: Your rate for a 30-minute phone consultation

3. **45-Minute Rate ***
   - **Type**: Number Input (Currency)
   - **Placeholder**: "$120"
   - **Info**: Your rate for a 45-minute phone consultation

4. **60-Minute Rate ***
   - **Type**: Number Input (Currency)
   - **Placeholder**: "$160"
   - **Info**: Your rate for a 60-minute phone consultation

### Section C: Calendar Connection

#### Calendar Integration (Optional)
- **Type**: Button Toggle
- **Info**: Connect your calendar to automatically sync your availability
- **Options**:
  1. **Google Calendar**
     - Icon: Google logo
     - Actions: Connect, Disconnect
  2. **Microsoft Outlook**
     - Icon: Microsoft logo
     - Actions: Connect, Disconnect
  3. **Apple Calendar**
     - Icon: Apple logo
     - Actions: Connect, Disconnect

### Section D: General Availability *

#### General Availability *
- **Type**: Textarea
- **Required**: Yes
- **Description**: Describe your typical availability or work schedule
- **Placeholder**: "e.g., Monday-Friday 9 AM - 5 PM EST, Weekends by appointment only"
- **Rows**: 4

### Section E: Clinical Approach *

#### Clinical Approach *
- **Type**: Textarea
- **Required**: Yes
- **Info**: Describe your approach to patient care and consultation style
- **Description**: Share your philosophy and methodology
- **Placeholder**: "Describe your clinical approach, patient care philosophy, and consultation style..."
- **Rows**: 5

---

## Step 6: Legal & Compliance

### Fields

#### 1. Languages Spoken *
- **Type**: Multi-Select Checkboxes
- **Required**: Yes (at least one)
- **Info**: Select all languages in which you can provide professional consultations
- **Options**: (17 total)
  - English
  - Spanish
  - Mandarin
  - Cantonese
  - French
  - German
  - Italian
  - Portuguese
  - Russian
  - Arabic
  - Hindi
  - Japanese
  - Korean
  - Vietnamese
  - Tagalog
  - Polish
  - Other

#### 2. Please Specify Other Language * (Conditional)
- **Type**: Text Input
- **Required**: Yes (if "Other" is selected above)
- **Placeholder**: "Enter language name"

#### 3. Background Check Consent *
- **Type**: Checkbox
- **Required**: Yes
- **Info**: We conduct background checks to ensure patient safety and maintain platform integrity
- **Text**: "I consent to a background check as part of the credentialing process"

#### 4. Terms of Use Agreement *
- **Type**: Checkbox
- **Required**: Yes
- **Info**: Review and accept our Medical Expert Terms of Use and Expectations
- **Text**: "I agree to the Medical Expert Terms of Use and Expectations" (linked)

#### 5. Professional Liability Insurance (Optional)
- **Type**: Textarea
- **Required**: No
- **Info**: Provide details about your malpractice insurance coverage if you have it
- **Description**: Include carrier name, policy number, and coverage amounts if applicable
- **Placeholder**: "e.g., Carrier: ABC Insurance Co., Policy #: 123456789, Coverage: $1M/$3M"
- **Rows**: 3

---

## Step 7: Account Setup & Verification

### Section A: Create Your Password

#### 1. Password *
- **Type**: Password Input (with show/hide toggle)
- **Required**: Yes
- **Placeholder**: "Enter a strong password"
- **Validation Requirements**:
  - ✓ At least 8 characters
  - ✓ One uppercase letter
  - ✓ One lowercase letter
  - ✓ One number
  - ✓ One special character (!@#$%^&*(),.?":{}|<>)

#### 2. Confirm Password *
- **Type**: Password Input (with show/hide toggle)
- **Required**: Yes
- **Validation**: Must match Password field
- **Placeholder**: "Re-enter your password"
- **Feedback**: Shows match/no match indicator

### Section B: Two-Factor Authentication

#### 1. Enable Two-Factor Authentication (Recommended)
- **Type**: Checkbox
- **Required**: No
- **Description**: Receive verification codes via SMS or authenticator app for added security

#### 2. Preferred 2FA Method * (Conditional)
- **Type**: Dropdown Select
- **Required**: Yes (if 2FA enabled)
- **Info**: Choose how you'd like to receive verification codes
- **Options**:
  - SMS Text Message
  - Authenticator App
  - Email

#### 3. Phone Number for SMS * (Conditional)
- **Type**: Tel Input
- **Required**: Yes (if SMS method selected)
- **Info**: We'll send verification codes to this number
- **Placeholder**: "(555) 123-4567"

#### Notes for Authenticator App
- **Display**: Information box
- **Text**: "📱 You'll receive a QR code after registration to set up your authenticator app (Google Authenticator, Authy, etc.)"

---

## Step 8: Application Complete

### Content (No Fields)

**Heading**: "Application Submitted Successfully!"

**Subheading**: "Thank you for submitting your application. We will review your credentials and contact you within 2-3 business days."

### What's Next?
1. ✓ Our credentialing team will verify your license and certifications
2. ✓ You'll receive an email with next steps and calendar integration instructions
3. ✓ Once approved, you can start accepting patient advocacy requests

### Confirmation
- Confirmation email sent to: [user's email]
- Action: "Submit Another Application" button

---

## Form Validation Summary

### Required Fields by Step

**Step 1** (4 required):
- First Name
- Last Name
- Email Address
- Phone Number

**Step 2** (5 required):
- Professional Role
- License Type
- License Number
- License State (at least one)
- Certification Status

**Step 3** (2 required):
- Professional School/Training Program
- Graduation Year

**Step 4** (3 required):
- Primary Specialty (at least one)
- Years in Practice
- Practice Type

**Step 5** (4+ required):
- Consultation Types (at least one)
- All applicable consultation rates (based on type selected)
- General Availability
- Clinical Approach

**Step 6** (3 required):
- Languages Spoken (at least one)
- Background Check Consent
- Terms of Use Agreement

**Step 7** (2 required, +2 conditional):
- Password
- Confirm Password
- If 2FA enabled: 2FA Method
- If SMS selected: SMS Phone Number

**Total Required Fields**: 23-25 (depending on 2FA selection)

---

## Data Submission

### Webhook Endpoint
- **URL**: `https://hook.us2.make.com/ipwl1f15dnwarwj1vovzyd67rqt1bj2k`
- **Method**: POST
- **Format**: JSON
- **Action**: Submits all form data on final step

### Post-Submission Flow
1. Application submitted to webhook
2. User redirected to Expert Dashboard (preview mode)
3. Confirmation email sent to user's email address
4. Credentialing team reviews application (2-3 business days)

---

## Expert Dashboard Preview

After successful submission, users are shown a preview of the Expert Dashboard with:
- Profile information (from onboarding)
- Profile photo (if uploaded)
- Mock appointments
- Mock notifications
- Mock earnings data
- Bank account connection setup
- Calendar management
- Quick actions

---

## Help & Support

**Contact**: onboarding@patientadvocates.com

**Application Duration**: Approximately 15-20 minutes to complete all steps

**Save Progress**: Currently not available - complete in one session

---

## Technical Notes

### File Upload Specifications
- **Accepted Formats**: All image formats (jpg, jpeg, png, gif, webp, etc.)
- **Maximum Size**: 5MB
- **Recommended**: Professional headshot, square format, minimum 200x200px
- **Processing**: Client-side conversion to base64 data URL

### Validation Rules
- Email: RFC 5322 compliant email format
- Phone: Free-form (international formats accepted)
- NPI: Exactly 10 numeric digits
- Graduation Year: 1950 to current year
- Password: 8+ characters with complexity requirements
- Consultation Rates: Numeric, can include decimals

### Conditional Logic
1. "Other" state shows text input for specification
2. "Other" specialty shows text input for specification
3. "Other" language shows text input for specification
4. Video consultation selected shows video rate fields
5. Phone consultation selected shows phone rate fields
6. 2FA enabled shows method selection
7. SMS 2FA method shows phone number field

---

*Document Version: 1.0*
*Last Updated: January 19, 2026*
*Form Version: Production*

import type { APIRoute } from 'astro';

/**
 * API endpoint to verify medical professional credentials
 * This checks against various medical databases based on the professional role
 */

interface VerificationRequest {
  professionalRole: string;
  licenseType: string;
  licenseNumber: string;
  licenseState: string;
  npiNumber?: string;
  firstName: string;
  lastName: string;
}

interface VerificationResponse {
  verified: boolean;
  verificationStatus: {
    license: boolean;
    npi: boolean;
    overallStatus: 'verified' | 'partial' | 'unverified' | 'pending';
  };
  details: {
    licenseStatus?: string;
    npiStatus?: string;
    message: string;
  };
  timestamp: string;
}

/**
 * Verify NPI Number via NPPES Registry
 * National Provider Identifier database maintained by CMS
 */
async function verifyNPI(npiNumber: string, firstName: string, lastName: string): Promise<{ verified: boolean; status: string }> {
  try {
    // NPPES NPI Registry API (free, public API)
    const response = await fetch(`https://npiregistry.cms.hhs.gov/api/?version=2.1&number=${npiNumber}`);
    
    if (!response.ok) {
      return { verified: false, status: 'API Error' };
    }

    const data = await response.json();
    
    if (data.result_count === 0) {
      return { verified: false, status: 'NPI not found' };
    }

    const provider = data.results[0];
    const basic = provider.basic;

    // Verify name match (case-insensitive)
    const firstNameMatch = basic.first_name?.toLowerCase() === firstName.toLowerCase();
    const lastNameMatch = basic.last_name?.toLowerCase() === lastName.toLowerCase();

    if (firstNameMatch && lastNameMatch) {
      return { verified: true, status: 'NPI verified with name match' };
    } else {
      return { verified: false, status: 'NPI found but name mismatch' };
    }
  } catch (error) {
    console.error('NPI verification error:', error);
    return { verified: false, status: 'Verification failed - system error' };
  }
}

/**
 * Verify Medical License via State Medical Board
 * Note: This is a placeholder - real implementation would require state-specific APIs
 */
async function verifyMedicalLicense(
  licenseType: string,
  licenseNumber: string,
  licenseState: string,
  firstName: string,
  lastName: string,
  professionalRole: string
): Promise<{ verified: boolean; status: string }> {
  try {
    // In a real implementation, you would:
    // 1. Route to the appropriate state medical board API based on licenseState
    // 2. Use different APIs for different credential types (MD, RN, PA-C, etc.)
    
    // Example state medical board APIs:
    // - California: Medical Board of California API
    // - Texas: Texas Medical Board License Verification
    // - New York: NYS Education Department Office of Professions
    // - Nursing: State Board of Nursing + Nursys (multi-state license verification)
    
    // For nursing licenses, you could use Nursys QuickConfirm:
    // https://www.nursys.com/
    
    // For now, we'll simulate the verification process
    // Replace this with actual API calls to state boards
    
    const isNursingRole = professionalRole.toLowerCase().includes('nurse') || 
                          professionalRole.toLowerCase().includes('rn') ||
                          professionalRole.toLowerCase().includes('np') ||
                          professionalRole.toLowerCase().includes('lvn') ||
                          professionalRole.toLowerCase().includes('lpn');
    
    if (isNursingRole) {
      // In production, call Nursys API or state nursing board
      // Example: await verifyNursysLicense(licenseNumber, licenseState);
      return { 
        verified: false, 
        status: 'Pending manual verification - Nursing license' 
      };
    }
    
    // For physicians, you could use state medical board APIs
    const isPhysician = professionalRole.toLowerCase().includes('physician') || 
                        licenseType.toLowerCase().includes('md') ||
                        licenseType.toLowerCase().includes('do');
    
    if (isPhysician) {
      // In production, call state medical board API
      // Example: await verifyStateMedicalBoard(licenseNumber, licenseState);
      return { 
        verified: false, 
        status: 'Pending manual verification - Medical license' 
      };
    }
    
    // For other healthcare professionals
    return { 
      verified: false, 
      status: 'Pending manual verification - Professional license' 
    };
    
  } catch (error) {
    console.error('License verification error:', error);
    return { verified: false, status: 'Verification failed - system error' };
  }
}

/**
 * Check ABMS (American Board of Medical Specialties) certification
 * For board-certified physicians
 */
async function verifyBoardCertification(
  firstName: string,
  lastName: string,
  certificationStatus: string
): Promise<{ verified: boolean; status: string }> {
  // ABMS does not have a public API, but you could:
  // 1. Use commercial services that aggregate this data
  // 2. Implement manual verification workflow
  // 3. Use individual specialty board verification tools
  
  if (certificationStatus === 'board-certified') {
    return { 
      verified: false, 
      status: 'Board certification requires manual verification' 
    };
  }
  
  return { verified: true, status: 'Not applicable' };
}

export const POST: APIRoute = async ({ request }) => {
  try {
    const body: VerificationRequest = await request.json();

    const {
      professionalRole,
      licenseType,
      licenseNumber,
      licenseState,
      npiNumber,
      firstName,
      lastName
    } = body;

    // Validate required fields
    if (!professionalRole || !licenseNumber || !licenseState || !firstName || !lastName) {
      return new Response(
        JSON.stringify({
          error: 'Missing required fields for verification'
        }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    let npiVerification = { verified: false, status: 'Not provided' };
    let licenseVerification = { verified: false, status: 'Pending' };

    // Verify NPI if provided (primarily for physicians and advanced practice providers)
    if (npiNumber && npiNumber.length === 10) {
      npiVerification = await verifyNPI(npiNumber, firstName, lastName);
    }

    // Verify medical/professional license
    licenseVerification = await verifyMedicalLicense(
      licenseType,
      licenseNumber,
      licenseState,
      firstName,
      lastName,
      professionalRole
    );

    // Determine overall verification status
    let overallStatus: 'verified' | 'partial' | 'unverified' | 'pending' = 'pending';
    
    if (npiVerification.verified && licenseVerification.verified) {
      overallStatus = 'verified';
    } else if (npiVerification.verified || licenseVerification.verified) {
      overallStatus = 'partial';
    } else if (licenseVerification.status.includes('Pending')) {
      overallStatus = 'pending';
    } else {
      overallStatus = 'unverified';
    }

    const response: VerificationResponse = {
      verified: overallStatus === 'verified',
      verificationStatus: {
        license: licenseVerification.verified,
        npi: npiVerification.verified,
        overallStatus
      },
      details: {
        licenseStatus: licenseVerification.status,
        npiStatus: npiVerification.status,
        message: getVerificationMessage(overallStatus, npiVerification, licenseVerification)
      },
      timestamp: new Date().toISOString()
    };

    return new Response(JSON.stringify(response), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });

  } catch (error) {
    console.error('Credential verification error:', error);
    return new Response(
      JSON.stringify({
        error: 'Failed to verify credentials',
        details: error instanceof Error ? error.message : 'Unknown error'
      }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
};

function getVerificationMessage(
  overallStatus: string,
  npiVerification: { verified: boolean; status: string },
  licenseVerification: { verified: boolean; status: string }
): string {
  switch (overallStatus) {
    case 'verified':
      return 'All credentials verified successfully';
    case 'partial':
      if (npiVerification.verified) {
        return `NPI verified. License verification: ${licenseVerification.status}`;
      }
      return `License verification: ${licenseVerification.status}. NPI: ${npiVerification.status}`;
    case 'pending':
      return 'Your credentials are pending manual verification. This typically takes 1-2 business days.';
    case 'unverified':
      return 'Unable to verify credentials automatically. Manual review required.';
    default:
      return 'Verification status unknown';
  }
}

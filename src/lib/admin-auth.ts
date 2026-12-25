import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';

export const PRIVATE_NO_STORE_HEADERS = {
    'Cache-Control': 'private, no-store, no-cache, must-revalidate, max-age=0',
    Pragma: 'no-cache',
} as const;

export async function requireAdminSession() {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
        return {
            session: null,
            errorResponse: NextResponse.json(
                { error: 'Unauthorized' },
                { status: 401, headers: PRIVATE_NO_STORE_HEADERS }
            ),
        };
    }

    if (session.user.role !== 'ADMIN') {
        return {
            session: null,
            errorResponse: NextResponse.json(
                { error: 'Forbidden' },
                { status: 403, headers: PRIVATE_NO_STORE_HEADERS }
            ),
        };
    }

    return { session, errorResponse: null };
}

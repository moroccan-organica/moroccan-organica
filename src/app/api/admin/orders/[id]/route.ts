import { supabaseAdmin } from '@/lib/supabase-admin';
import { NextRequest, NextResponse } from 'next/server';
import { PRIVATE_NO_STORE_HEADERS, requireAdminSession } from '@/lib/admin-auth';

export async function PUT(
    request: NextRequest,
    context: { params: Promise<{ id: string }> }
) {
    try {
        const { errorResponse } = await requireAdminSession();
        if (errorResponse) return errorResponse;

        const { id } = await context.params;
        const body = await request.json();
        const { status } = body;

        if (!status) {
            return NextResponse.json(
                { error: 'Status is required' },
                { status: 400, headers: PRIVATE_NO_STORE_HEADERS }
            );
        }

        const { data: order, error } = await supabaseAdmin
            .from('Order')
            .update({ status })
            .eq('id', id)
            .select()
            .single();

        if (error) throw error;

        return NextResponse.json(order, { headers: PRIVATE_NO_STORE_HEADERS });
    } catch (error) {
        console.error('Error updating order:', error);
        return NextResponse.json(
            { error: 'Failed to update order' },
            { status: 500, headers: PRIVATE_NO_STORE_HEADERS }
        );
    }
}

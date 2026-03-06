import { Resend } from 'resend';
import { NextResponse } from 'next/server';
import { getLeadGenEmailHtml, getClientConfirmationEmailHtml } from '@/lib/email-templates';

export async function POST(req: Request) {
    const resend = new Resend(process.env.RESEND_API_KEY);

    try {
        const { name, email, phone, message } = await req.json();

        if (!name || !email || !message) {
            return NextResponse.json(
                { error: 'Missing required fields' },
                { status: 400 }
            );
        }

        // Send internal notification email
        const businessEmailPromise = resend.emails.send({
            from: 'Legal Wellness <info@updates.bornmanmarlow.co.za>',
            to: ['web@bornmanmarlow.co.za'],
            subject: `New Lead: ${name}`,
            replyTo: email,
            html: getLeadGenEmailHtml(name, email, phone, message),
        });

        // Send client confirmation email
        const clientEmailPromise = resend.emails.send({
            from: 'Legal Wellness <info@updates.bornmanmarlow.co.za>',
            to: [email],
            subject: `Thank You for Contacting Legal Wellness`,
            html: getClientConfirmationEmailHtml(name),
        });

        const [businessResult, clientResult] = await Promise.all([
            businessEmailPromise,
            clientEmailPromise
        ]);

        if (businessResult.error) {
            console.error('Resend Business Email Error:', businessResult.error);
            return NextResponse.json({ error: businessResult.error }, { status: 400 });
        }

        if (clientResult.error) {
            console.warn('Resend Client Email Warning (Internal notification still sent):', clientResult.error);
            // We don't necessarily want to fail the whole request if the client email fails, 
            // but we should log it. For now, we'll proceed as long as the business email sent.
        }

        console.log('Resend Success. Business:', businessResult.data, 'Client:', clientResult.data);
        return NextResponse.json({ message: 'Email(s) sent successfully', data: { business: businessResult.data, client: clientResult.data } });
    } catch (err) {
        console.error('Submission Error:', err);
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}

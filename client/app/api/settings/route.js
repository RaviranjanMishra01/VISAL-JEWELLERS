import { NextResponse } from 'next/server';
import { getSettings, saveSettings } from '@/lib/db-server';
import { productEmitter } from '@/lib/events';
import { isAdmin } from '@/lib/auth-server';

export async function GET() {
  try {
    const settings = await getSettings();
    return NextResponse.json(settings);
  } catch (error) {
    console.error('Error fetching settings:', error);
    return NextResponse.json({ error: 'Failed to fetch settings' }, { status: 500 });
  }
}

export async function PUT(request) {
  try {
    if (!(await isAdmin())) {
      return NextResponse.json({ error: 'Unauthorized. Admin access required' }, { status: 401 });
    }

    const body = await request.json();
    const currentSettings = await getSettings();

    const updatedSettings = {
      email: body.email !== undefined ? body.email.trim() : currentSettings.email,
      phone: body.phone !== undefined ? body.phone.trim() : currentSettings.phone,
      address: body.address !== undefined ? body.address.trim() : currentSettings.address,
      brandDesc: body.brandDesc !== undefined ? body.brandDesc.trim() : currentSettings.brandDesc,
      storySubtitle: body.storySubtitle !== undefined ? body.storySubtitle.trim() : currentSettings.storySubtitle,
      storyTitle: body.storyTitle !== undefined ? body.storyTitle.trim() : currentSettings.storyTitle,
      storyText: body.storyText !== undefined ? body.storyText.trim() : currentSettings.storyText
    };

    await saveSettings(updatedSettings);

    // Emit event to inform SSE stream clients of settings changes
    productEmitter.emit('settings-change', updatedSettings);

    return NextResponse.json(updatedSettings);
  } catch (error) {
    console.error('Error saving settings:', error);
    return NextResponse.json({ error: 'Failed to update settings' }, { status: 500 });
  }
}

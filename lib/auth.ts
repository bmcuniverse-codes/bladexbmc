import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';

export async function requireUser() {
  const supabase = await createClient();
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    redirect('/auth/login');
  }

  const { data: profile, error: profileError } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .maybeSingle();

  if (profileError) {
    console.error('Profile lookup error:', profileError);
  }

  if (!profile) {
    const newProfile = {
      id: user.id,
      email: user.email ?? '',
      full_name:
        user.user_metadata?.full_name ||
        user.user_metadata?.name ||
        'Member',
      role: 'member',
      status: 'active',
      must_change_password: false,
    };

    const { data: createdProfile, error: createError } = await supabase
      .from('profiles')
      .insert(newProfile)
      .select('*')
      .single();

    if (createError) {
      console.error('Profile creation error:', createError);
      return {
        user,
        profile: {
          ...newProfile,
        },
        supabase,
      };
    }

    return {
      user,
      profile: createdProfile,
      supabase,
    };
  }

  if (profile.status === 'suspended') {
    await supabase.auth.signOut();
    redirect('/auth/login?error=suspended');
  }

  if (profile.status === 'removed') {
    await supabase.auth.signOut();
    redirect('/auth/login?error=removed');
  }

  return {
    user,
    profile,
    supabase,
  };
}

export async function requireAdmin() {
  const { supabase, user, profile } = await requireUser();

  if (!profile || profile.role !== 'admin' || profile.status !== 'active') {
    redirect('/dashboard');
  }

  return {
    supabase,
    user,
    profile,
  };
}


import { supabase } from './supabase-config.js';

const rolePermissions = {
  admin: ['view', 'project_edit', 'finance_edit', 'user_manage'],

  project_officer: ['view', 'project_edit'],

  finance_officer: ['view', 'finance_edit'],

  management: ['view']
};

async function protectDashboard() {

  const {
    data: { session },
    error: sessionError
  } = await supabase.auth.getSession();

  if (sessionError || !session) {
    window.location.replace('./login.html');
    return;
  }

  // Confirm current user with Auth server
  const {
    data: { user },
    error: userError
  } = await supabase.auth.getUser();

  if (userError || !user) {
    await supabase.auth.signOut();
    window.location.replace('./login.html');
    return;
  }

  // Retrieve role from secured database
  const { data, error } = await supabase
    .from('app_user_roles')
    .select('role')
    .eq('user_id', user.id)
    .maybeSingle();

  if (error || !data) {
    document.documentElement.classList.remove('auth-pending');

    document.body.innerHTML = `
      <main style="padding:50px;text-align:center">
        <h2>Access Not Assigned</h2>
        <p>Please contact your SEDCO Insight administrator.</p>
        <button id="exitLogin">Return to Login</button>
      </main>
    `;

    document.getElementById('exitLogin')
      .addEventListener('click', async () => {
        await supabase.auth.signOut();
        window.location.replace('./login.html');
      });

    return;
  }

  const role = data.role;

  window.SEDCO_USER = user;
  window.SEDCO_USER_ROLE = role;
  window.SEDCO_PERMISSIONS = rolePermissions[role] || [];

  // Apply role-based visibility
  document.querySelectorAll('[data-roles]')
    .forEach(element => {

      const allowed = element.dataset.roles
        .split(',')
        .map(x => x.trim());

      element.hidden = !allowed.includes(role);
    });

  // Logout
  const logoutButton =
    document.getElementById('logoutBtn');

  if (logoutButton) {
    logoutButton.addEventListener('click', async () => {
      await supabase.auth.signOut();
      window.location.replace('./login.html');
    });
  }

  document.documentElement.classList.remove('auth-pending');

}

protectDashboard();

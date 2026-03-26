type UserRole = 'user' | 'agent' | 'distributor' | 'admin';

export interface SupabaseUser {
  id: string;
  email?: string;
  user_metadata?: Record<string, any>;
}

export interface Session {
  access_token: string;
  user: SupabaseUser;
}

type QueryError = { message: string; code?: string } | null;
type QueryResponse<T> = { data: T; error: QueryError };
type Filter = { type: 'eq' | 'in'; column: string; value: any };

const SESSION_KEY = 'mock_supabase_session';
const STORAGE_PREFIX = 'mock_supabase_storage_';

const db: Record<string, any[]> = {
  profiles: [],
  user_roles: [],
  agent_profiles: [],
  distributor_profiles: [],
  distributor_agents: [],
  leads: [],
  agent_gallery_images: [],
  agent_reviews: [],
  agent_analytics: [],
  agent_admin_notes: [],
  agent_notifications: [],
  newsletter_subscribers: [],
};

let currentSession: Session | null = loadSession();

const authListeners = new Set<(event: string, session: Session | null) => void>();

function loadSession(): Session | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? (JSON.parse(raw) as Session) : null;
  } catch {
    return null;
  }
}

function saveSession(session: Session | null) {
  currentSession = session;
  if (!session) {
    localStorage.removeItem(SESSION_KEY);
  } else {
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  }
}

function emitAuthEvent(event: string, session: Session | null) {
  authListeners.forEach((cb) => cb(event, session));
}

function ensureTable(table: string): any[] {
  if (!db[table]) db[table] = [];
  return db[table];
}

function getPublicAgentInfoRows() {
  const profiles = ensureTable('profiles');
  const agents = ensureTable('agent_profiles');

  return agents
    .filter((a) => a.is_profile_approved !== false)
    .map((a) => {
      const profile = profiles.find((p) => p.id === a.id) || {};
      return {
        id: a.id,
        full_name: profile.full_name || null,
        avatar_url: profile.avatar_url || null,
        phone: profile.phone || null,
        whatsapp_number: profile.whatsapp_number || null,
        location: a.location || null,
        years_experience: a.years_experience || 0,
        specializations: a.specializations || [],
        languages: a.languages || [],
        license_number: a.license_number || null,
        subscription_plan: a.subscription_plan || 'starter',
        cover_page: a.cover_page || 'gradient-teal',
        bio: a.bio || '',
        is_profile_approved: a.is_profile_approved !== false,
        claims_settled: a.claims_settled || 0,
        claims_amount: a.claims_amount || '0',
        claims_processed: a.claims_processed || '0',
        success_rate: a.success_rate || '0%',
        approx_client_base: a.approx_client_base || '0',
        wants_claims_leads: !!a.wants_claims_leads,
        wants_portfolio_leads: !!a.wants_portfolio_leads,
        insurance_segments: a.insurance_segments || [],
        serviceable_cities: a.serviceable_cities || [],
        response_time: a.response_time || 'N/A',
        company_name: a.company_name || null,
        product_portfolio: a.product_portfolio || {},
        show_contact_info: a.show_contact_info !== false,
      };
    });
}

function getPublicAgentReviewsRows() {
  return ensureTable('agent_reviews').filter((r) => r.is_approved !== false);
}

function getTableRows(table: string): any[] {
  if (table === 'public_agent_info') return getPublicAgentInfoRows();
  if (table === 'public_agent_reviews') return getPublicAgentReviewsRows();
  return ensureTable(table);
}

function applyFilters(rows: any[], filters: Filter[]) {
  return rows.filter((row) => {
    return filters.every((f) => {
      if (f.type === 'eq') return row[f.column] === f.value;
      if (f.type === 'in') return Array.isArray(f.value) && f.value.includes(row[f.column]);
      return true;
    });
  });
}

class MockQueryBuilder implements PromiseLike<QueryResponse<any[]>> {
  private mode: 'select' | 'insert' | 'update' | 'delete' = 'select';
  private filters: Filter[] = [];
  private limitCount: number | null = null;
  private orderColumn: string | null = null;
  private orderAscending = true;
  private insertRows: any[] = [];
  private updatePayload: Record<string, any> = {};

  constructor(private table: string) {}

  select(_columns?: string) {
    this.mode = 'select';
    return this;
  }

  eq(column: string, value: any) {
    this.filters.push({ type: 'eq', column, value });
    return this;
  }

  in(column: string, values: any[]) {
    this.filters.push({ type: 'in', column, value: values });
    return this;
  }

  order(column: string, options?: { ascending?: boolean }) {
    this.orderColumn = column;
    this.orderAscending = options?.ascending ?? true;
    return this;
  }

  limit(count: number) {
    this.limitCount = count;
    return this;
  }

  insert(data: Record<string, any> | Record<string, any>[]) {
    this.mode = 'insert';
    this.insertRows = Array.isArray(data) ? data : [data];
    return this;
  }

  update(data: Record<string, any>) {
    this.mode = 'update';
    this.updatePayload = data;
    return this;
  }

  delete() {
    this.mode = 'delete';
    return this;
  }

  async single(): Promise<QueryResponse<any | null>> {
    const result = await this.execute();
    return { data: result.data[0] ?? null, error: result.error };
  }

  async maybeSingle(): Promise<QueryResponse<any | null>> {
    const result = await this.execute();
    return { data: result.data[0] ?? null, error: result.error };
  }

  then<TResult1 = QueryResponse<any[]>, TResult2 = never>(
    onfulfilled?: ((value: QueryResponse<any[]>) => TResult1 | PromiseLike<TResult1>) | null,
    onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | null,
  ): Promise<TResult1 | TResult2> {
    return this.execute().then(onfulfilled as any, onrejected as any);
  }

  private async execute(): Promise<QueryResponse<any[]>> {
    const rows = getTableRows(this.table);

    if (this.mode === 'insert') {
      const inserted = this.insertRows.map((row) => ({ id: row.id || crypto.randomUUID(), ...row }));
      rows.push(...inserted);
      return { data: inserted, error: null };
    }

    const matched = applyFilters(rows, this.filters);

    if (this.mode === 'update') {
      matched.forEach((row) => Object.assign(row, this.updatePayload));
      return { data: matched, error: null };
    }

    if (this.mode === 'delete') {
      const remaining = rows.filter((row) => !matched.includes(row));
      db[this.table] = remaining;
      return { data: matched, error: null };
    }

    let result = [...matched];
    if (this.orderColumn) {
      const col = this.orderColumn;
      const dir = this.orderAscending ? 1 : -1;
      result.sort((a, b) => {
        if (a[col] === b[col]) return 0;
        return a[col] > b[col] ? dir : -dir;
      });
    }
    if (this.limitCount !== null) {
      result = result.slice(0, this.limitCount);
    }

    return { data: result, error: null };
  }
}

const supabaseAuth = {
  onAuthStateChange(callback: (event: string, session: Session | null) => void) {
    authListeners.add(callback);
    return {
      data: {
        subscription: {
          unsubscribe: () => authListeners.delete(callback),
        },
      },
    };
  },
  async getSession() {
    return { data: { session: currentSession }, error: null };
  },
  async signInWithPassword({ email }: { email: string; password: string }) {
    const role: UserRole = email.includes('admin')
      ? 'admin'
      : email.includes('agent')
        ? 'agent'
        : email.includes('distributor')
          ? 'distributor'
          : 'user';

    const existingProfile = ensureTable('profiles').find((p) => p.email === email);
    const userId = existingProfile?.id || crypto.randomUUID();

    if (!existingProfile) {
      ensureTable('profiles').push({
        id: userId,
        email,
        full_name: email.split('@')[0],
        phone: null,
        avatar_url: null,
        is_verified: true,
      });
      ensureTable('user_roles').push({ user_id: userId, role });
      if (role === 'agent') {
        ensureTable('agent_profiles').push({ id: userId, subscription_plan: 'starter', is_profile_approved: true });
      }
      if (role === 'distributor') {
        ensureTable('distributor_profiles').push({ id: userId, company_name: '', region: '' });
      }
    }

    const session: Session = {
      access_token: `mock-token-${userId}`,
      user: { id: userId, email, user_metadata: { role } },
    };

    saveSession(session);
    emitAuthEvent('SIGNED_IN', session);
    return { data: { user: session.user, session }, error: null };
  },
  async signUp({ email, options }: { email: string; password: string; options?: any }) {
    const role = (options?.data?.role as UserRole) || 'user';
    const userId = crypto.randomUUID();

    ensureTable('profiles').push({
      id: userId,
      email,
      full_name: options?.data?.full_name || email.split('@')[0],
      phone: options?.data?.phone || null,
      avatar_url: null,
      is_verified: true,
      display_name: options?.data?.full_name || null,
      whatsapp_number: options?.data?.phone || null,
      residence_address: null,
    });
    ensureTable('user_roles').push({ user_id: userId, role });
    if (role === 'agent') {
      ensureTable('agent_profiles').push({
        id: userId,
        subscription_plan: options?.data?.subscription_plan || 'starter',
        company_name: options?.data?.company_name || null,
        is_profile_approved: true,
      });
    }
    if (role === 'distributor') {
      ensureTable('distributor_profiles').push({ id: userId, company_name: options?.data?.company_name || '' });
    }

    const session: Session = {
      access_token: `mock-token-${userId}`,
      user: { id: userId, email, user_metadata: { role } },
    };

    saveSession(session);
    emitAuthEvent('SIGNED_IN', session);
    return { data: { user: session.user, session }, error: null };
  },
  async signOut() {
    saveSession(null);
    emitAuthEvent('SIGNED_OUT', null);
    return { error: null };
  },
  async setSession(session: Session) {
    saveSession(session);
    emitAuthEvent('SIGNED_IN', session);
    return { data: { session }, error: null };
  },
};

const supabaseFunctions = {
  async invoke(name: string, options?: { body?: any }) {
    const body = options?.body || {};

    if (name === 'validate-promo-code') {
      const code = String(body.code || '').trim();
      return { data: { valid: code.length > 0 && code.toLowerCase() !== 'invalid' }, error: null };
    }

    if (name === 'demo-login') {
      const role: UserRole = body?.type || 'user';
      const email = `demo-${role}@padosi.local`;
      const authResult = await supabaseAuth.signInWithPassword({ email, password: 'demo' });
      return { data: { session: authResult.data.session }, error: null };
    }

    if (name === 'rewrite-bio') {
      const baseBio = String(body.bio || '').trim();
      return { data: { bio: baseBio || 'Experienced insurance advisor focused on client-first guidance.' }, error: null };
    }

    return { data: { ok: true }, error: null };
  },
};

const supabaseStorage = {
  from(bucket: string) {
    return {
      async upload(path: string, file: File) {
        const url = URL.createObjectURL(file);
        localStorage.setItem(`${STORAGE_PREFIX}${bucket}/${path}`, url);
        return { data: { path }, error: null };
      },
      getPublicUrl(path: string) {
        const stored = localStorage.getItem(`${STORAGE_PREFIX}${bucket}/${path}`);
        return { data: { publicUrl: stored || '' } };
      },
      async remove(paths: string[]) {
        paths.forEach((p) => localStorage.removeItem(`${STORAGE_PREFIX}${bucket}/${p}`));
        return { data: null, error: null };
      },
    };
  },
};

const supabaseChannels = new Set<any>();

export const supabase = {
  auth: supabaseAuth,
  functions: supabaseFunctions,
  storage: supabaseStorage,
  from(table: string) {
    return new MockQueryBuilder(table);
  },
  async rpc(name: string, args: Record<string, any>) {
    if (name === 'has_role') {
      const userId = args._user_id;
      const role = args._role;
      const roles = ensureTable('user_roles');
      const hasRole = roles.some((r) => r.user_id === userId && r.role === role);
      return { data: hasRole, error: null };
    }

    if (name === 'check_lead_rate_limit') {
      return { data: true, error: null };
    }

    return { data: null, error: null };
  },
  channel(name: string) {
    const channel = {
      name,
      on() {
        return channel;
      },
      subscribe() {
        supabaseChannels.add(channel);
        return channel;
      },
    };
    return channel;
  },
  removeChannel(channel: any) {
    supabaseChannels.delete(channel);
  },
};
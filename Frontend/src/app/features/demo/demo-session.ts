import { inject, Injectable } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

// Public demonstration credentials; not used by the authenticated API.
export const DEMO_EMAIL = 'demo@stormdesk.dev';
export const DEMO_PASSWORD = 'Storm123';
const SESSION_KEY = 'stormdesk:demo-session';

@Injectable({ providedIn: 'root' })
export class DemoSession {
  private active = false;

  isActive(): boolean {
    try {
      return sessionStorage.getItem(SESSION_KEY) === 'active';
    } catch {
      return this.active;
    }
  }

  signIn(email: string, password: string): boolean {
    if (email.trim().toLowerCase() !== DEMO_EMAIL || password !== DEMO_PASSWORD) return false;
    this.active = true;
    try { sessionStorage.setItem(SESSION_KEY, 'active'); } catch {}
    return true;
  }

  signOut(): void {
    this.active = false;
    try { sessionStorage.removeItem(SESSION_KEY); } catch {}
  }
}

export const demoGuard: CanActivateFn = () =>
  inject(DemoSession).isActive() || inject(Router).parseUrl('/demo/login');

export const demoGuestGuard: CanActivateFn = () =>
  !inject(DemoSession).isActive() || inject(Router).parseUrl('/demo');

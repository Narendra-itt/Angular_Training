import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { UserService } from '../Services/userservice/user.service';

export const authGuard: CanActivateFn = (route, state) => {

  const userService = inject(UserService);
  const router = inject(Router);

  const user = userService.getUser();

  // User is logged in
  if (user) {

    // If user opens "/"
    if (state.url === '/') {
      return router.parseUrl(`/home/${user.city}`);
    }

    return true;
  }

  // User is not logged in
  if (state.url !== '/login') {
    return router.parseUrl('/login');
  }

  return true;
};

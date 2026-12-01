import type { Middleware } from '@reduxjs/toolkit';
import { baseApi } from '../api/baseApi';

export const appMiddleware: Middleware[] = [baseApi.middleware];

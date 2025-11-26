import { getContext, setContext, untrack } from 'svelte';
import { setupConvex } from './client.svelte.js';
import { ConvexClient, type ConvexClientOptions } from 'convex/browser';

/**
 * Type representing the state of an auth integration with Convex.
 *
 * @public
 */
export type ConvexAuthState = {
	isLoading: boolean;
	isAuthenticated: boolean;
};

export type UseAuth = () => {
	isLoading: boolean;
	isAuthenticated: boolean;
	fetchAccessToken: (args: { forceRefreshToken: boolean }) => Promise<string | null>;
};

const _contextKey = '$$_convexAuthClient';

export const useConvexAuth = (): ConvexAuthState => {
	return getContext(_contextKey);
};

export const setConvexAuthContext = (authState: ConvexAuthState) => {
	return setContext(_contextKey, authState);
};

export const setupConvexAuth = (
	url: string,
	useAuth: UseAuth,
	options: ConvexClientOptions = {}
): ConvexClient => {
	const { isLoading, isAuthenticated, fetchAccessToken } = useAuth();

	const client = setupConvex(url, options);
	client.setAuth(fetchAccessToken);

	setConvexAuthContext({
        get isLoading() {
            return isLoading;
        },
        get isAuthenticated() {
            return isAuthenticated;
        }
    });

	return client;
};

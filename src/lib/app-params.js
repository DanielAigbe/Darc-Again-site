const getAppParams = () => {
	return {
		appId: 'local-app',
		token: null,
		fromUrl: window.location.href,
		functionsVersion: '1.0',
		appBaseUrl: window.location.origin,
	}
}

export const appParams = getAppParams();


export const appParams = {
	...getAppParams()
}

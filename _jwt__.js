/**
 * 1. after login: server will create a jwt token
 * 
 * 2. store in in the client side: (localstorage, httpOnly Cookie, in memory/variable)
 * 
 * 3. now send this jwt token in the header of your fetch req(if you keep in memory or localstorage) if you keep it in httpOnly cookie there is slightly different techniques
 * 
 * 4. server will verify the token. and will provide the secured data to the verified user.
 * 
 * 
 * 
 * 
 * 
 * ---------------Access token vs Refresh Token-------------------
 * 
 * 1. Generate Token
 */
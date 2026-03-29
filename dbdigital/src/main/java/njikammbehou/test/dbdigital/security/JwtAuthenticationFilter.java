package njikammbehou.test.dbdigital.security;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;
import org.springframework.util.StringUtils;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.List;
import java.util.stream.Collectors;

@Component
@RequiredArgsConstructor
@Slf4j
public class JwtAuthenticationFilter extends OncePerRequestFilter {

    private final TokenService tokenService;

    @Override
    protected void doFilterInternal(HttpServletRequest request,
                                    HttpServletResponse response,
                                    FilterChain filterChain) throws ServletException, IOException {
        if (SecurityContextHolder.getContext().getAuthentication() == null) {
            String accessToken = resolveAccessToken(request);
            if (StringUtils.hasText(accessToken) && tokenService.validateAccessToken(accessToken)) {
                setAuthentication(accessToken);
            } else {
                refreshFromCookie(request, response);
            }
        }
        filterChain.doFilter(request, response);
    }

    private void refreshFromCookie(HttpServletRequest request, HttpServletResponse response) {
        String refreshToken = resolveRefreshToken(request);
        if (!StringUtils.hasText(refreshToken) || !tokenService.isRefreshTokenValid(refreshToken)) {
            return;
        }
        try {
            TokenPair pair = tokenService.rotateRefreshToken(refreshToken);
            setAuthentication(pair.accessToken());
            rewriteRefreshCookie(response, pair.refreshToken());
            response.setHeader("Authorization", "Bearer " + pair.accessToken());
        } catch (RuntimeException ex) {
            log.debug("Unable to rotate refresh token: {}", ex.getMessage());
        }
    }

    private String resolveAccessToken(HttpServletRequest request) {
        String header = request.getHeader("Authorization");
        if (!StringUtils.hasText(header) || !header.startsWith("Bearer ")) {
            return null;
        }
        return header.substring(7);
    }

    private String resolveRefreshToken(HttpServletRequest request) {
        if (request.getCookies() == null) {
            return null;
        }
        for (Cookie cookie : request.getCookies()) {
            if (AuthConstants.REFRESH_TOKEN_COOKIE.equals(cookie.getName())) {
                return cookie.getValue();
            }
        }
        return null;
    }

    private void rewriteRefreshCookie(HttpServletResponse response, String refreshToken) {
        Cookie cookie = new Cookie(AuthConstants.REFRESH_TOKEN_COOKIE, refreshToken);
        cookie.setHttpOnly(true);
        cookie.setSecure(false);
        cookie.setPath("/");
        cookie.setMaxAge(tokenService.getRefreshTokenMaxAgeSeconds());
        response.addCookie(cookie);
    }

    private void setAuthentication(String accessToken) {
        String email = tokenService.getSubject(accessToken);
        List<SimpleGrantedAuthority> authorities = tokenService.extractAuthorities(accessToken).stream()
                .map(SimpleGrantedAuthority::new)
                .collect(Collectors.toList());
        UsernamePasswordAuthenticationToken authentication =
                new UsernamePasswordAuthenticationToken(email, null, authorities);
        SecurityContextHolder.getContext().setAuthentication(authentication);
    }
}

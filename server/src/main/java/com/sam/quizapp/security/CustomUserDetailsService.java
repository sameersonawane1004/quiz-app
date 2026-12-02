package com.sam.quizapp.security;

import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.stereotype.Service;

import com.sam.quizapp.DAO.UserDao;
import com.sam.quizapp.model.User;

@Service 
public class CustomUserDetailsService implements UserDetailsService {
    private final UserDao userDao;

    public CustomUserDetailsService(UserDao userDao){
        this.userDao=userDao;
    }

    @Override 
    public UserDetails loadUserByUsername(String email) throws UsernameNotFoundException{
        User user=userDao.findByEmail(email)
                .orElseThrow(() -> new UsernameNotFoundException(
                    "User not found :"+email
                )
            );
            return org.springframework.security.core.userdetails.User
                    .withUsername(user.getEmail())
                    .password(user.getPassword())
                    .authorities("ROLE_"+ user.getRole())
                    .build();
    }
}

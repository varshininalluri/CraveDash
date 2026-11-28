package com.cravedash.jwtservice.client;

import com.cravedash.jwtservice.entity.User;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

@FeignClient(name = "USER-SERVICE")
public interface UserClient {

    @GetMapping("/api/users/username/{username}")
    User getUserByUsername(@PathVariable("username") String username);
}

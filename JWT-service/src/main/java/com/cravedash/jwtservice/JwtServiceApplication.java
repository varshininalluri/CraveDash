package com.cravedash.jwtservice;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.openfeign.EnableFeignClients;

@SpringBootApplication
@EnableFeignClients
public class JwtServiceApplication {

public static void main(String[] args) {
SpringApplication.run(JwtServiceApplication.class, args);
}

}
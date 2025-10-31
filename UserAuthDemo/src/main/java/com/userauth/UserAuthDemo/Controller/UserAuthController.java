package com.userauth.UserAuthDemo.Controller;

import com.userauth.UserAuthDemo.DTO.ApiResponse;
import com.userauth.UserAuthDemo.Model.UserDetail;
import com.userauth.UserAuthDemo.Services.UserAuthService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api")
public class UserAuthController {

    @Autowired
    UserAuthService userAuthService;

    @PostMapping("/user/validate")
    public ResponseEntity<ApiResponse> checkIfUserEmailExists(@RequestBody UserDetail userDetail){
//        System.out.println(email);
        int statusCode=userAuthService.checkIfUserEmailExists(userDetail.getEmail());
        System.out.println(statusCode);
        if(statusCode==200)
            return ResponseEntity.ok(new ApiResponse(true,"Email Exists"));

        return ResponseEntity.status(400).body(new ApiResponse(false,"Email not Found"));
    }

    @PostMapping("/user/login")
    public ResponseEntity<ApiResponse> validateUser(@RequestBody UserDetail userDetail){
        System.out.println(userDetail);
        int statusCode= userAuthService.validateUser(userDetail);
        System.out.println("Status Code Recieved in Controller: "+statusCode);
        if(statusCode==200){
            return ResponseEntity.ok(new ApiResponse(true,"Login Successful"));
        }
        else if (statusCode==401)
        {
            return ResponseEntity.status(401).body(new ApiResponse(false,"Password Invalid"));
        }
        return ResponseEntity.status(400).body(new ApiResponse(false,"User not Found"));
    }

    @PostMapping("/user/register")
    public ResponseEntity<ApiResponse> addUser(@RequestBody UserDetail userDetail){
        System.out.println(userDetail);
           boolean success= userAuthService.addUser(userDetail);
           if(success){
               return ResponseEntity.ok(new ApiResponse(true,"User Registered"));
           }
           return ResponseEntity.badRequest()
                   .body(new ApiResponse(false,"User Exists"));
    }

    @GetMapping("/user/test")
    public HashMap<String,String> testing(){
         Map<String,String> map=new HashMap<>();
         map.put("Error","user Exists!!!");
         return (HashMap<String, String>) map;

    }

    @GetMapping("/users")
    public List<UserDetail> getUsers(){
        return userAuthService.getUsers();
    }

    @DeleteMapping("/users/delete")
    public void deleteUsers(){
        userAuthService.deleteUsers();
    }

}

package com.userauth.UserAuthDemo.Services;

import com.userauth.UserAuthDemo.Model.UserDetail;
import com.userauth.UserAuthDemo.Repository.UserAuthRepo;
import org.springframework.data.domain.Example;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;


@Service
public class UserAuthService {

    private final UserAuthRepo userAuthRepo;
    private final BCryptPasswordEncoder passwordEncoder;

    //constructor DI
    public UserAuthService(UserAuthRepo userAuthRepo,BCryptPasswordEncoder passwordEncoder){
        this.userAuthRepo=userAuthRepo;
        this.passwordEncoder=passwordEncoder;

    }


    //✔✔ done
    public boolean addUser(UserDetail userDetail) {
        boolean exists = userAuthRepo.existsByEmail(userDetail.getEmail());
        if (!exists) {
            userDetail.setPassWord(passwordEncoder.encode(userDetail.getPassWord()));
            System.out.println(userDetail);
            userAuthRepo.save(userDetail);
            return true;
        }
        return false;


    }

    //✔✔✔✔✔🔥🔥🔥😎😎😎 done
    //returns 200 if user exists and password is correct | 400 if user is not found | 401 if password is not correct
    public int validateUser(UserDetail userDetail){
        boolean doesUserExists= userAuthRepo.existsByEmail(userDetail.getEmail());

        System.out.println(doesUserExists);
        if(doesUserExists){
            String passwordHash=userAuthRepo.findByEmail(userDetail.getEmail()).getPassWord();
            System.out.println("User Object Found: "+userAuthRepo.findByEmail(userDetail.getEmail()));
            if(passwordEncoder.matches(userDetail.getPassWord(),passwordHash)){
                System.out.println(passwordEncoder.matches(userDetail.getPassWord(),passwordHash));
                return 200;
            }
            return 401;
        }
        return 400;
    }

    public int checkIfUserEmailExists(String email){
        boolean doesEmailExist=userAuthRepo.existsByEmail(email);
        System.out.println(doesEmailExist);
        return doesEmailExist? 200:400;
    }







    public List<UserDetail> getUsers() {
        return userAuthRepo.findAll();
    }

    public void deleteUsers(){
        userAuthRepo.deleteAll();
    }

//    public String checkIfUserEmailExists(String email){
//        return userAuthRepo.existsByEmail(email)?"User Found":"404";
//    }



}

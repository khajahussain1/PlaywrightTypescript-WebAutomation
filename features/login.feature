Feature: Login Feature

  #Scenario: Login Successfully
   # Given User launches application
   # When User enters username "standard_user"
    #And User enters password "secret_sauce"
    #And User clicks login
    #Then User should login successfully

Scenario: Login successfully
 Given User launches application
 When User logs in with credentials
 Then User click on login button
 Then User should be navigated to home page
 When User adds product to cart

    
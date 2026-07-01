#import "AppDelegate.h"

#import <React/RCTBundleURLProvider.h>
#import <CodePush/CodePush.h>
#import "RNSplashScreen.h"
#import <Firebase.h>
#import <PushKit/PushKit.h>                    /* <------ add this line */
#import "RNVoipPushNotificationManager.h"      /* <------ add this line */
#import "RNCallKeep.h"
#import <React/RCTLinkingManager.h>
#import <UserNotifications/UserNotifications.h>
#import <RNCPushNotificationIOS.h>
#import <GoogleMaps/GoogleMaps.h>

@implementation AppDelegate

- (BOOL)application:(UIApplication *)application didFinishLaunchingWithOptions:(NSDictionary *)launchOptions
{
  self.moduleName = @"OwsApp";
    // You can add your custom initial props in the dictionary below.
  // They will be passed down to the ViewController used by React Native.
  self.initialProps = @{};
  
  [RNVoipPushNotificationManager voipRegistration];
  [RNCallKeep setup:@{
      @"appName": @"Awesome App",
      @"maximumCallGroups": @3,
      @"maximumCallsPerCallGroup": @1,
      @"supportsVideo": @NO,
    }];
  
  
  bool didFinish=[super application:application didFinishLaunchingWithOptions:launchOptions];
  [GMSServices provideAPIKey:@"AIzaSyBGL8KTkIx-cGw7oqS8N-hhqsRDU0riPYA"];
  [FIRApp configure];
  [RNSplashScreen show];
  return didFinish;
  // UIView *rootView = RCTAppSetupDefaultRootView(bridge, @"OwsApp", nil);

  // if (@available(iOS 13.0, *)) {
  //   rootView.backgroundColor = [UIColor systemBackgroundColor];
  // } else {
  //   rootView.backgroundColor = [UIColor whiteColor];
  // }

  // self.window = [[UIWindow alloc] initWithFrame:[UIScreen mainScreen].bounds];
  // UIViewController *rootViewController = [UIViewController new];
  // rootViewController.view = rootView;
  // self.window.rootViewController = rootViewController;
  // [self.window makeKeyAndVisible];

  // [FIRApp configure];
  // [RNSplashScreen show];
  // return YES;
}


- (BOOL)application:(UIApplication *)app openURL:(NSURL *)url
            options:(NSDictionary<UIApplicationOpenURLOptionsKey,id> *)options
{
  return [RCTLinkingManager application:app openURL:url options:options];
}



- (NSURL *)sourceURLForBridge:(RCTBridge *)bridge
{
  return [self getBundleURL];
}
- (NSURL *)getBundleURL
{
#if DEBUG
  return [[RCTBundleURLProvider sharedSettings] jsBundleURLForBundleRoot:@"index"];
#else
  return [CodePush bundleURL];
#endif
}

// Required for the register event.
- (void)application:(UIApplication *)application didRegisterForRemoteNotificationsWithDeviceToken:(NSData *)deviceToken
{
 [RNCPushNotificationIOS didRegisterForRemoteNotificationsWithDeviceToken:deviceToken];
}
// Required for the notification event. You must call the completion handler after handling the remote notification.
- (void)application:(UIApplication *)application didReceiveRemoteNotification:(NSDictionary *)userInfo
fetchCompletionHandler:(void (^)(UIBackgroundFetchResult))completionHandler
{
  [RNCPushNotificationIOS didReceiveRemoteNotification:userInfo fetchCompletionHandler:completionHandler];
}
// Required for the registrationError event.
- (void)application:(UIApplication *)application didFailToRegisterForRemoteNotificationsWithError:(NSError *)error
{
 [RNCPushNotificationIOS didFailToRegisterForRemoteNotificationsWithError:error];
}
// Required for localNotification event
- (void)userNotificationCenter:(UNUserNotificationCenter *)center
didReceiveNotificationResponse:(UNNotificationResponse *)response
         withCompletionHandler:(void (^)(void))completionHandler
{
  [RNCPushNotificationIOS didReceiveNotificationResponse:response];
}


- (void)pushRegistry:(PKPushRegistry *)registry didUpdatePushCredentials:(PKPushCredentials *)credentials forType:(PKPushType)type {
  // Register VoIP push token (a property of PKPushCredentials) with server
  [RNVoipPushNotificationManager didUpdatePushCredentials:credentials forType:(NSString *)type];
}
- (void)pushRegistry:(PKPushRegistry *)registry didReceiveIncomingPushWithPayload:(PKPushPayload *)payload forType:(PKPushType)type withCompletionHandler:(void (^)(void))completion {
    NSDictionary *custom = [payload.dictionaryPayload valueForKey:@"custom"];
    NSLog(@"custom123123123");
    NSLog(@"%@", custom);
    NSDictionary *a = [custom valueForKey:@"a"];
    NSString *uuid =  [a valueForKey:@"uuid"];
    NSString *status = [a valueForKey:@"status"];
    NSString *handle = [a valueForKey:@"from"];
  
//    NSString *domain = [a valueForKey:@"domain"];
//    NSString *token = [a valueForKey:@"token"];
//    NSString *room = [a valueForKey:@"room"];
//    NSString *handle = [a valueForKey:@"mobile"];

//  [RNVoipPushNotificationManager addCompletionHandler:uuid completionHandler:completion];
  // Process the received push
  [RNVoipPushNotificationManager didReceiveIncomingPushWithPayload:payload forType:(NSString *)type];
  if([status isEqual: @"1"]) {
    [RNCallKeep reportNewIncomingCall: uuid
                               handle: handle
                           handleType: @"generic"
                             hasVideo: false
                  localizedCallerName: handle
                      supportsHolding: YES
                         supportsDTMF: YES
                     supportsGrouping: YES
                   supportsUngrouping: YES
                          fromPushKit: YES
                              payload: custom
                withCompletionHandler: completion];
          completion();
  } else {
        int reasonId = 6;
        [RNCallKeep endCallWithUUID: uuid reason: reasonId];
        completion();
        return;
  }

}
//
//
//-(void)application:(UIApplication *)application didReceiveRemoteNotification:(NSDictionary *)userInfo fetchCompletionHandler:(void (^)(UIBackgroundFetchResult))completionHandler{
//  NSLog(@"didReceiveRemoteNotification: %@", userInfo);
////    NSString *callId = [[NSUserDefaults standardUserDefaults] stringForKey:@"uuid"];
////    NSString status = [[userInfo objectForKey:@"status"] boolValue];
//  
////    if([status isEqual: @"0"]) {
////    int reasonId = 6;
////    [RNCallKeep endCallWithUUID: callId reason: reasonId];
////    }
//    completionHandler(UIBackgroundFetchResultNewData);
//}

- (BOOL)application:(UIApplication *)application
continueUserActivity:(NSUserActivity *)userActivity
 restorationHandler:(void(^)(NSArray * __nullable restorableObjects))restorationHandler
{
  return [RNCallKeep application:application
            continueUserActivity:userActivity
              restorationHandler:restorationHandler];
}

@end

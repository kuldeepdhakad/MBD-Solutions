class ApiEndpoints {
  // Auth
  static const String login = '/auth/login';
  static const String register = '/auth/register';
  static const String me = '/auth/me';
  static const String logout = '/auth/logout';
  static const String refresh = '/auth/refresh';

  // Products & Services
  static const String products = '/products';
  static const String services = '/services';
  static const String projects = '/projects';
  static const String publicHome = '/public/home';

  // Custom Project Builder
  static const String builderOptions = '/builder/options';
  static const String builderCalculateQuote = '/builder/calculate-quote';
  static const String builderSubmit = '/builder/submit';
  static const String builderMyProjects = '/builder/my-projects';

  // Payments
  static const String razorpayOrder = '/payments/razorpay';
  static const String restaurantOrders = '/restaurant/orders';
  static const String gymPayments = '/gym/payments';

  // Support & Contact
  static const String contacts = '/contacts';
}

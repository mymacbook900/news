export const rolePermissions = {
  "Manager": {
    tabs: ["Product", "Team", "Farmer", "Home", "Profile"],
    profileMenu: ["Personal Details", "Address Details", "Bank Details", "Document Details", "Team Report","Personal Report"],
    actions: ["startVisit", "startDemo", "requestAreaManager", "addFarmer"],
        report:["Order Details","Visit Details","Demo Details","Attendance Details","Payment Details","Work List","Complaint"]

  },

  "Sales Officer": {
    tabs: ["Product", "Farmer", "Cart", "Home", "Profile"],
    profileMenu: ["Personal Details", "Address Details","Bank Details", "Document Details", "Personal Report"],
    actions: ["startVisit", "startDemo", "requestManager", "addFarmer"],
        report:["Order Details","Visit Details","Demo Details","Attendance Details","Payment Details","Work List","Complaint"]

  },

  "Area Manager": {
    tabs: ["Product","Cart","Order","Farmer", "Dashboard", "Profile"],
    profileMenu: ["Personal Details", "Address Details", "Bank Details","Personal Report"],
    actions: ["startVisit", "addFarmer"],
    report:["Visit Details","Demo Details","Attendance Details","Payment Details","Complaint"]
  },

  // FUTURE ROLE
  "Super Admin": {
    tabs: ["Product", "Users", "Report", "Profile"],
    profileMenu: ["Personal Details", "Personal Report", "Report"],
    actions: ["everything"],
  }
};

<%@page import="java.sql.*"%>

<%!
   PreparedStatement pstat = null;
   Connection conn = null;
   ResultSet result = null;
   int resultsetcount = 0;
   Date daybgndt = null;
   String parameter = new String();//request.getParameter("dateType");
%>
<%
   parameter = "dateType";
   try
   {
      Class.forName("sun.jdbc.odbc.JdbcOdbcDriver");
      conn = DriverManager.getConnection("jdbc:odbc:my","cust","cust");
      //if(dateType.equals("DBD"))
      {
/*
   This the testing query tested on cust/cust@cust start here
*/
	      pstat = conn.prepareStatement("select cal_date "+
	                                     "from calanerr "+
	                                    "where cal_daybgnsts = ? ");
	      pstat.setString(1,"Y");
/*
   This the testing query tested on cust/cust@cust end here
*/
/*
	      pstat = con.prepareStatement("select cal_date "+
	                                     "from calendar_hdr_gen "+
	                                    "where clh_daybgnsts = ? +
	                                      "and clh_dayendsts is null ");
	      pstat.setString(1,"Y");
*/
	      result = pstat.executeQuery();
	      //if(result.next());
	      while(result.next())
	      {
	         daybgndt = result.getDate(1);
	         resultsetcount = resultsetcount + 1;
	      }
	      result.close();
	      pstat.close();
	      if(resultsetcount > 1)
	      {
	         System.out.println("Multiple day begin found.");
	      }
/*	      else if(resultsetcount == 0)
	      {
	         pstat = conn.prepareStatement("select min(cal_date) "+
	                                         "from calanerr "+
	                                        "where cal_daybgnsts is null ");
	         result = pstat.executeQuery();
	         while(result.next())
	         {
	            daybgndt = result.getDate(1);
	            resultsetcount = resultsetcount + 1;
	         }
	         result.close();
	         pstat.close();
	      }
*/	      else
	      {
	         System.out.println("Multiple day begin found.");
	      }
      }
   }
   catch(ClassNotFoundException cnfe1)
   {
      System.out.println("Driver not loaded "+cnfe1.getMessage());
   }
   catch(SQLException sqle1)
   {
      System.out.println(" SQL Exception occured "+sqle1.getMessage());
   }
%>
<%=""+daybgndt.toString()%>
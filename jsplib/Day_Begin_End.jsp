<%@page import="commonClasses.*"%>
<%@page import="java.sql.*"%>
<%! String r="";%>
<%
		String entry_date=(String)request.getParameter("entry_date");
		String flag=(String)request.getParameter("flag");
		String module=(String)request.getParameter("module");
		r="Success";
		entry_date=entry_date.replaceAll("-","/"); 
		//System.out.println("report_name--------"+report_name);		
		Connection cn=(Connection)session.getAttribute("p_conn");
		System.out.println("before call TO DAY BEGIN");
		CallableStatement proc=null;
	    try
		{
			proc = cn.prepareCall("{ call Call_Day_Begin (?,?,?) }");
			proc.setString(1,entry_date);
			proc.setString(2,flag);
			proc.setString(3,module);
			//proc.setString(4,int_amt);
			
			// Register the type of the OUT parameter
			//proc.registerOutParameter(6,Types.VARCHAR);
			proc.execute();
			//outParam = proc.getString(6);
			proc.close();
		}
		catch(Exception e)
		{
			r="Error";
			System.out.println(e.getMessage());
			e.printStackTrace();
		}
%>			
<%=r %>
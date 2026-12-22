<%@page import="commonClasses.*"%>
<%@page import="java.sql.*"%>
<%! String r="Success";%>
<%
		String module=(String)request.getParameter("module");
		String user_code=(String)request.getParameter("user_code");
		r="Success";
		//entry_date=entry_date.replaceAll("-","/");
		Connection cn=(Connection)session.getAttribute("p_conn");
		//System.out.println("before call TO Close Transaction");
		CallableStatement proc=null;
	    try
		{
			proc = cn.prepareCall("{ call Call_Useralerts_Proc (?,?) }");
			proc.setString(1,module);
			proc.setString(2,user_code);
			proc.execute();
			proc.close();
			//System.out.println("End Close Transaction");
		}
		catch(Exception e)
		{
			r="Error";
			System.out.println(e.getMessage());
			e.printStackTrace();
		}
%>			
<%=r %>
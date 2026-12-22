<%@page import="java.sql.*"%>
<%@page import="java.io.*"%>
<%@page import="java.util.*"%>
<%
	System.out.println(" ---IN callAppProc---- -> ");
	
	String res="";
	try
	{
		String proc=request.getParameter("proc");
		System.out.println(" proc ="+proc);
		Connection conn=(Connection)session.getAttribute("p_conn");
		CallableStatement callableStatement = null;
		callableStatement= conn.prepareCall("{call "+proc+"}");
		callableStatement.execute();
		callableStatement.close();
		res="Success";
		System.out.println(" ---end of callAppProc---- -> ");
      }
    catch(Exception e)
    {
		res=e.toString();
        System.out.println(e.toString());
	}		
%>	
<%=res%>
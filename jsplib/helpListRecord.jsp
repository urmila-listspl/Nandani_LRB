<%@page contentType="text/html;charset=UTF-8"%>
<%@page import="java.lang.*"%>
<%@page import="java.sql.*"%>
<%@page import="java.io.*"%>
<%@page import="java.util.*"%>
<%
	request.setCharacterEncoding("UTF-8");
	response.getCharacterEncoding();
	request.getCharacterEncoding();
%>
<%!

  String colNames="";
  String valueStr="";
  String textStr="";
  Connection cn=null;
  String sqlstat;
  PreparedStatement ps;
  ResultSet rs;
  ResultSetMetaData rsmd;
  int rsCnt=0;
  String colHeadArray[];
  String colHead="";
  String okLabel="ok";
  String cancelLabel="cancel";
  String colWidthArray[];
  String colWidth="";
  String selectLovQuery="";
  String concatStr="&nbsp;&nbsp;&nbsp;&nbsp;&para;&nbsp;&nbsp;&nbsp;&nbsp";
  String lovFind="";
  int addFlag=0;
%>
<link rel="stylesheet" href="../csslib/common.css">
<script src="../jslib/library.js"></script>
<script src="../jslib/helpListRecord.js"></script>
<script src="../jslib/keyListener.js"></script>
<%
    colHeadArray=request.getParameter("colhead").split(",");
    okLabel=request.getParameter("okLabel");
    cancelLabel=request.getParameter("cancelLabel");
    colWidthArray=request.getParameter("colwidth").split(",");
    selectLovQuery=request.getParameter("selectLovQuery");
    lovFind=request.getParameter("lovFind");
    if (selectLovQuery.indexOf("~")!=-1)
    {
      selectLovQuery=selectLovQuery.replaceAll("~","=");
    }
	if (selectLovQuery.indexOf("#")!=-1)
    {
      selectLovQuery=selectLovQuery.replaceAll("#","+");
    }
    if (selectLovQuery.indexOf("@")!=-1)
    {
      selectLovQuery=selectLovQuery.replaceAll("@","+");
    }
	if (selectLovQuery.indexOf(":")!=-1)
    {
      selectLovQuery=selectLovQuery.replaceAll(":","%");
    }
	System.out.println("NEW LOV Query==========="+selectLovQuery+"============");

try
{
	  cn =(java.sql.Connection) session.getAttribute("p_conn");
  	  ps=cn.prepareStatement(selectLovQuery);
	  rs=ps.executeQuery();
          rsmd= rs.getMetaData();
          colHead="";
	  for(int colCnt=1;colCnt<=rsmd.getColumnCount();colCnt++)
	  {
	      if(colWidthArray[colCnt-1] !="0")
	      {
 		colHead=colHead+colHeadArray[colCnt-1]+concatStr;
 	      }
 	  }
 %>
<html>
	<head>
		<meta http-equiv="Content-Type" content="text/html; charset=iso-8859-1">
		<title>List Of Values</title>
	</head>
	<body class="form_bgcolor">
		<form name="lovform" id="lovform" onLoad="doOnLoad()"  accept-charset="UTF-8">
		  <table align="left" >
			<tr align="left">
				<td>
					<input name="ok" id="ok" type="button"  value="<%=okLabel%>" onClick="cclose()" class="for_smallbutton">
					<label>&nbsp;</label>
					<input name="cancel" id="cancel" type="button" value="<%=cancelLabel%>" onClick="pgcancel()" class="for_smallbutton">
				</td>
			</tr>
			<tr>
				<td>
					<table id="lovTable">
 <tr>
    <td>
                <label id='colLabel'><%=colHead%></label>
    </td>
 </tr>
 <tr>
   <td>
                <select id='colValue' name='colValue'>
<%
	  while(rs.next())
          {
             valueStr="";
             textStr="";
             addFlag=1;
	     for(int colCnt=1;colCnt<=rsmd.getColumnCount();colCnt++)
	     {
	        String colValueStr="";
	        try
	        {
	          colValueStr =rs.getString(colCnt);
	        }
	        catch(Exception ex)
	        {
		   ex.printStackTrace();
		   System.out.println(ex.toString());
		   colValueStr =rs.getInt(colCnt)+"";
	        }
	        if(colWidthArray[colCnt-1]!="0")
	        {
	           valueStr=valueStr+colValueStr+concatStr;
	        }
	        textStr=textStr+colValueStr+",";
	     }
	     String lovFindStr="*";
//	        System.out.println(textStr+"==="+addFlag+"==="+lovFindStr+"==="+lovFind+"====");
	     if(lovFind.equals(""))
	        {
		       addFlag=0;
		}
		else
		{
		        lovFindStr=valueStr.substring(0,lovFind.length());
			if(lovFindStr.equals(lovFind))
			{
			  addFlag=0;
			}
//		        System.out.println(valueStr+"==="+addFlag+"==="+lovFindStr+"==="+lovFind+"====");
		}
	     if(addFlag==0)
	     {
%>
                <option value='<%=textStr%>'><%=valueStr%></option>
<%
             }
          rsCnt++;
       }
%>
                </select>

	</td>
    </tr>
  </td>
 </tr>
<%
}
catch (Exception e)
{
   e.printStackTrace();
   System.out.println(e.toString());
}				
%>
			</table>
		   </table>
		</form>
	</body>
</html>

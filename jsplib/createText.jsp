<%@page contentType="text/html;charset=UTF-8"%>
<%@page import="java.lang.*"%>
<%@page import="java.sql.*"%>
<%@page import="java.io.*"%>
<%@page import="java.util.*"%>
<%@page import="java.io.File"%>
<%@page import="java.io.FileWriter"%>
<%@page import="java.io.FileReader"%>

<%
	request.setCharacterEncoding("UTF-8");
	response.getCharacterEncoding();
	request.getCharacterEncoding();
    String sqlStatementStr=request.getParameter("queryString");
    String tnm =(String)request.getParameter("tbnm");
    String fldnm =(String)request.getParameter("fldnm");
    String lovflg = (String)request.getParameter("lovflg");
    String bsurl = (String)request.getParameter("bsurl");
    String sid = (String)request.getParameter("sessionid");
    String tableType=(String)request.getParameter("tableType");
    String path=(String)session.getAttribute("p_path");
	int filenm_seq=1;
	String fname = "";
	String baseurl = "";
	String xmlname="";
try
{
//  charachter replace start
	String charArray[]={"~","@",":"};
	String replWithCharArray[]={"=","+","%"};
	for(int charCnt=0;charCnt<charArray.length;charCnt++)
	{
		if (sqlStatementStr.indexOf(charArray[charCnt])!=-1)
		{
			sqlStatementStr=sqlStatementStr.replaceAll(charArray[charCnt],replWithCharArray[charCnt]);
		}
	}
//  charachter replace end
		System.out.println("createText.jsp = Query == "+sqlStatementStr);

		Connection cn =(java.sql.Connection) session.getAttribute("p_conn");

// file sequence start
		PreparedStatement psSeqUpd = cn.prepareStatement("update sequences_mst_gen "+
													 " set sqm_curseqno = decode(nvl(sqm_curseqno,0),32000,1,sqm_curseqno) + 1 "+
												   " where sqm_name = 'FILENM_SEQ' ");
		psSeqUpd.executeUpdate();
		cn.commit();
		PreparedStatement psSeq = cn.prepareStatement("select sqm_curseqno "+
													 " from sequences_mst_gen "+
													" where sqm_name = 'FILENM_SEQ' ");
		ResultSet rsSeq=psSeq.executeQuery();
		if(rsSeq.next())
		{
			filenm_seq=rsSeq.getInt(1);
		}

// file sequence end
		fname = path+"config//tempxml//"+tnm+"_"+sid+"_"+filenm_seq+".XML";
		baseurl = bsurl+"config//tempxml//"+tnm+"_"+sid+"_"+filenm_seq+".XML";
		xmlname=tnm+"_"+sid+"_"+filenm_seq+".XML";
		//File fn = new File(fname);
		OutputStreamWriter fw = new OutputStreamWriter(new FileOutputStream(fname),"UTF-8");

	
		PreparedStatement ps=cn.prepareStatement(sqlStatementStr);
		ResultSet rs=ps.executeQuery();
		ResultSetMetaData rsmd= rs.getMetaData();

		String colVal="";
		int rowId=1;
		//File fn1 = new File(fname);
		//FileWriter fw=new FileWriter(fn1);

		fw.write("<rows>");

		int noOfColumns=rsmd.getColumnCount();
//		System.out.println(" noOfColumns  "+noOfColumns);
		int noOfColumnsDtl=noOfColumns;
	  
		while(rs.next())
		{
			fw.write("<row id='"+rowId+"'>");
			for(int colCnt=0;colCnt<noOfColumnsDtl;colCnt++)
			{
				int columnCnt=colCnt+1;
				int type = rsmd.getColumnType(columnCnt);
				String columnName=rsmd.getColumnName(columnCnt);
//	System.out.println(colCnt+"== type== "+type);
				if (type == Types.VARCHAR || type == Types.CHAR) 
				{
					colVal=rs.getString(columnCnt);
				}// if end of column type  
				else 
				{
					colVal=""+rs.getInt(columnCnt);
				}// else end of column type 
				if(rs.wasNull())
				{
					colVal = "";
				}
				else
				{
					colVal = colVal.trim();
				}
//	System.out.println("==colVal=="+colVal);
			   fw.write("<cell id='"+columnName+"'>"+colVal+"</cell>");
			}//for end of colCnt
		    fw.write("<cell id='dummy1'>"+baseurl+"</cell>");
		    fw.write("<cell id='dummy2'>"+rowId+"</cell>");
			fw.write("</row>");
//	System.out.println("==rowId=="+rowId);
			rowId++;
		}//while end of rs.next
		fw.write("</rows>");
		fw.close();
		rs.close();
		ps.close();
	  
   System.out.println("in createText="+xmlname);
}
catch (Exception e)
{
   e.printStackTrace();
   System.out.println("in createText="+e.toString());
}				
%>

<%="#"+xmlname%>

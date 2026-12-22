<%@page contentType="text/html;charset=UTF-8"%>
<%@page import="java.lang.*"%>
<%@page import="java.sql.*"%>
<%@page import="java.io.*"%>
<%@page import="java.util.*"%>
<%@page import="javax.xml.parsers.DocumentBuilder"%>
<%@page import="javax.xml.parsers.DocumentBuilderFactory"%>
<%@page import="org.w3c.dom.Document"%>
<%@page import="org.w3c.dom.Element"%>
<%@page import="org.w3c.dom.Node"%>
<%@page import="org.w3c.dom.NodeList"%>
<%@page import="org.w3c.dom.NamedNodeMap"%>
<%@page import="javax.xml.transform.*"%>
<%@page import="javax.xml.transform.dom.*"%>
<%@page import="javax.xml.transform.stream.*"%>
<%@page import="java.util.Date"%>;
<%@page import="java.text.DateFormat"%>;
<%@page import="java.text.SimpleDateFormat"%>

<%
	request.setCharacterEncoding("UTF-8");
	response.getCharacterEncoding();
	Date date = new Date(); 
	SimpleDateFormat sdf = new SimpleDateFormat("yyyyMMdd_hhmmss_a");
	String formattedDate = sdf.format(date);
	String delimiter="!!!!";
	
    String sqlStatementStr="";
    String procStr="";
    String bsurl = (String)request.getParameter("bsurl");
    String path=(String)session.getAttribute("p_path");
	String queryCode=(String)request.getParameter("queryCode");;
	String module=(String)request.getParameter("module");;
    String tbnm ="query_table";
    String tableType="detail";
	int filenm_seq=1;
	String xmlFileName = "";
	String csvFileName = "";
	String baseurl = "";
	String csvname="";
	String seqName="";
	String seqQry="";
	String seqNo="";
	String tempTable="";
	String selectQry="";
	int flag=0;
	try
	{
		System.out.println("Query Code :- "+queryCode+" And module :- "+module);
	//  charachter replace start
		Connection cn =(java.sql.Connection) session.getAttribute("p_conn");
		String queryrept_defmst_gen="select nvl(qrdf_dbprocwithprm,'`') qrdf_dbprocwithprm,nvl(qrdf_qrytoexecute,' ') qrdf_qrytoexecute ";
		queryrept_defmst_gen=queryrept_defmst_gen+" ,nvl(qrdf_where,' ') qrdf_where ,nvl(qrdf_orderby,' ') qrdf_orderby ";
		queryrept_defmst_gen=queryrept_defmst_gen+" ,nvl(qrdf_dynamictable,'`') qrdf_dynamictable";
		queryrept_defmst_gen=queryrept_defmst_gen+" from queryrept_defmst_gen ";
		queryrept_defmst_gen=queryrept_defmst_gen+" where  qrdf_prgid='"+queryCode+"'";
		queryrept_defmst_gen=queryrept_defmst_gen+" and  qrdf_module='"+module+"'";
		queryrept_defmst_gen=queryrept_defmst_gen+" and  nvl(qrdf_qrytorept,'Q')='Q'";
		PreparedStatement queryrept_defmst_genPs= cn.prepareStatement(queryrept_defmst_gen);
		ResultSet queryrept_defmst_genRs=queryrept_defmst_genPs.executeQuery();
		System.out.println(queryrept_defmst_gen);
		if(queryrept_defmst_genRs.next())
		{
			procStr=queryrept_defmst_genRs.getString(1);
			sqlStatementStr=queryrept_defmst_genRs.getString(2)+" "+queryrept_defmst_genRs.getString(3)+" "+queryrept_defmst_genRs.getString(4);
			tempTable=queryrept_defmst_genRs.getString(5);
			if(!tempTable.equals("`"))
			{
				selectQry="select coldtls from "+tempTable;
			}
		}
		String queryrept_prmtl1_gen="select lower(qrpm_prmid),qrpm_datatype from queryrept_prmtl1_gen ";
		queryrept_prmtl1_gen=queryrept_prmtl1_gen+" where qrpm_prgid='"+queryCode+"'";
		queryrept_prmtl1_gen=queryrept_prmtl1_gen+" and  qrpm_module='"+module+"'";
		queryrept_prmtl1_gen=queryrept_prmtl1_gen+" and  nvl(qrpm_qryorrpt,'Q')='Q'";
		queryrept_prmtl1_gen=queryrept_prmtl1_gen+" order by qrpm_dispseq";
		PreparedStatement queryrept_prmtl1_genPs= cn.prepareStatement(queryrept_prmtl1_gen);
		ResultSet queryrept_prmtl1_genRs=queryrept_prmtl1_genPs.executeQuery();
		sqlStatementStr=sqlStatementStr+" ";
//start get oracle sequence name
		if(sqlStatementStr.indexOf("#")!=-1)
		{
			String seqQryArrary[]=sqlStatementStr.split("#");
			seqName=seqQryArrary[1];
			System.out.println("createQueryCSV.jsp seqName== "+seqName);
//end get oracle sequence name

//start get oracle sequence no
			seqQry="select df_getset_oraseq('"+seqName+"') seqno from dual";
			//System.out.println("createQueryCSV.jsp seqQry== "+seqQry);
			PreparedStatement seqQryPs= cn.prepareStatement(seqQry);
			ResultSet seqQryRs=seqQryPs.executeQuery();
			if(seqQryRs.next())
			{
				seqNo=seqQryRs.getString(1);
			}
			seqQryPs.close();
			seqQryRs.close();
//end get oracle sequence no
		}

//start parameter name replace with parameter value in query and procedure
		while(queryrept_prmtl1_genRs.next())
		{
			String paraName=queryrept_prmtl1_genRs.getString(1);
			String dataType=queryrept_prmtl1_genRs.getString(2);
			String paraValue=request.getParameter(paraName);
			System.out.println("createQueryCSV.jsp = dataType == "+dataType+" paraName="+paraName+" paraValue="+paraValue);
			if(paraValue==null)
			{
				paraValue="";
			}
			if(dataType.equals("varchar") || dataType.equals("date"))
			{
				paraValue="'"+paraValue+"'";
			}
			sqlStatementStr=sqlStatementStr.replaceAll("(?i):"+paraName+" ",paraValue+" ");
			sqlStatementStr=sqlStatementStr.replaceAll("(?i):"+paraName+"=",paraValue+"=");
			sqlStatementStr=sqlStatementStr.replaceAll("(?i):"+paraName+",",paraValue+",");
			sqlStatementStr=sqlStatementStr.replaceAll("(?i):"+paraName,paraValue);
			if(!procStr.equals("`"))
			{
				procStr=procStr.replaceAll("(?i):"+paraName+" ",paraValue+" ");
				procStr=procStr.replaceAll("(?i):"+paraName+",",paraValue+",");
				procStr=procStr.replaceAll("(?i):"+paraName,paraValue);
			}
		}
//end parameter name replace with parameter value in query and procedure

//start procedure execute
		if(!procStr.equals("`"))
		{
			CallableStatement callableStatement = null;
			procStr=procStr.replaceAll("(?i)#"+seqName+"#",seqNo);
			callableStatement= cn.prepareCall("{call "+procStr+"}");
			callableStatement.execute();
			callableStatement.close();
		}
//end procedure execute

//start get link type column sequence in string
		String queryrept_grdcltl2_gen="select qrgc_coldispseq,qrgc_colid,qrgc_link";
		queryrept_grdcltl2_gen=queryrept_grdcltl2_gen+" from queryrept_grdcltl2_gen ";
		queryrept_grdcltl2_gen=queryrept_grdcltl2_gen+" where qrgc_prgid='"+queryCode+"'";
		queryrept_grdcltl2_gen=queryrept_grdcltl2_gen+" and  qrgc_module='"+module+"' and qrgc_link is not null ";
		queryrept_grdcltl2_gen=queryrept_grdcltl2_gen+" order by qrgc_coldispseq";
		PreparedStatement queryrept_grdcltl2_genPs= cn.prepareStatement(queryrept_grdcltl2_gen);
		ResultSet queryrept_grdcltl2_genRs=queryrept_grdcltl2_genPs.executeQuery();
		String columnSeq=",";
		while(queryrept_grdcltl2_genRs.next())
		{
			columnSeq=columnSeq+queryrept_grdcltl2_genRs.getString(1)+",";
//			columnLink=columnLink+queryrept_grdcltl2_genRs.getString(3)+","
		}
	    queryrept_grdcltl2_genPs.close();
	    queryrept_grdcltl2_genRs.close();
//end get link column type sequence in string

//start file write
		String fStrCSV=tbnm+"_"+tableType+"_"+formattedDate+".csv";
		String fStrXML=tbnm+"_"+tableType+"_"+formattedDate+".xml";
		String fTempStr="config//tempxml//";
		csvFileName = path+fTempStr+fStrCSV;
		xmlFileName = path+fTempStr+fStrXML;
		baseurl = bsurl+fTempStr+fStrXML;
		csvname=fStrCSV;
	
		OutputStreamWriter fwcsv = new OutputStreamWriter(new FileOutputStream(csvFileName),"UTF-8");
		DocumentBuilderFactory factory = DocumentBuilderFactory.newInstance();
		DocumentBuilder builder = factory.newDocumentBuilder();
		Document doc= builder.newDocument();
		Element rowNode = doc.createElement("rows");
		doc.appendChild(rowNode);

		if(seqName!=null)
		{
			sqlStatementStr=sqlStatementStr.replaceAll("(?i)#"+seqName+"#",seqNo);
		}
		System.out.println("in createQueryCSV sqlStatementStr="+sqlStatementStr);
		PreparedStatement ps=cn.prepareStatement(sqlStatementStr);
		ResultSet rs=ps.executeQuery();
		ResultSetMetaData rsmd= rs.getMetaData();
	
		String colVal="";
		
		int rowId=1;
	
		int noOfColumns=rsmd.getColumnCount();
	//		System.out.println(" noOfColumns  "+noOfColumns);
		int noOfColumnsDtl=noOfColumns;
		while(rs.next())
		{
			flag=1;
			Element row = doc.createElement("row");
			row.setAttribute("id",""+rowId);
			rowNode.appendChild(row);
			String colValStr="";
			for(int colCnt=0;colCnt<noOfColumnsDtl;colCnt++)
			{
				int columnCnt=colCnt+1;
				String columnName=rsmd.getColumnName(columnCnt);
				colVal=rs.getString(columnCnt);
				if(rs.wasNull())
				{
					colVal = "";
				}
				else
				{
					colVal = colVal.trim();
				}
				colValStr=colValStr+colVal+"~";
				Element node = doc.createElement("cell");
				node.setAttribute("id",columnName);
				node.appendChild(doc.createTextNode(colVal));
				row.appendChild(node);

				String columnCntStr=","+columnCnt+",";
				if(columnSeq.indexOf(columnCntStr)!=-1)
				{
				    String href="<a href=\"javascript:void(0)\"";//+columnLinkArray[columnCnt]+"\"";
					href=href+"\" onClick=\"callLink('"+columnName+"~"+colVal+"')\">"+colVal+"</a>";
					colVal=href;
					//System.out.println("==colVal=="+colVal);
				}
				fwcsv.write(colVal+delimiter);
				colVal=colVal.replaceAll("<","&lt;");
				colVal=colVal.replaceAll(">","&gt;");
				
			}//for end of colCnt
		   colVal=baseurl.trim();
		   fwcsv.write(colVal+delimiter);
		   Element node = doc.createElement("cell");
		   node.setAttribute("id",tbnm);
		   node.appendChild(doc.createTextNode(colVal));
		   row.appendChild(node);
		   colVal=""+rowId;
		   fwcsv.write(colValStr);
		   node = doc.createElement("cell");
		   node.setAttribute("id",tbnm);
		   node.appendChild(doc.createTextNode(colVal));
		   row.appendChild(node);
		   fwcsv.write("\n");
		   rowId++;
		}//while end of rs.next
		DOMSource domSource = new DOMSource(doc);
		TransformerFactory tf = TransformerFactory.newInstance();
		Transformer transformer = tf.newTransformer();
		transformer.setOutputProperty(OutputKeys.OMIT_XML_DECLARATION, "no");
		transformer.setOutputProperty(OutputKeys.METHOD, "xml");
		transformer.setOutputProperty(OutputKeys.ENCODING, "UTF-8");
		StreamResult sr = new StreamResult(xmlFileName);
		transformer.transform(domSource, sr);
		fwcsv.flush();
		fwcsv.close();
		rs.close();
		ps.close();
		if(selectQry!="")
		{
		  selectQry=selectQry+" where seqno="+seqNo+" and rowno=1";
		  csvname=selectQry+"~"+csvname;
		}
		if(flag==0)
		{
			csvname="#";
		}
//end file write
	   System.out.println("in createQueryCSV="+csvname);
	}
	catch (Exception e)
	{
	   e.printStackTrace();
	   System.out.println("in createQueryCSV="+e.toString());
	   csvname="#";
	}				
%>

<%="#"+csvname%>

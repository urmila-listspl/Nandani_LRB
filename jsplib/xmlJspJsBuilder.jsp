<%@page contentType="text/html;charset=UTF-8"%>
<%@page import="java.sql.*"%>
<%@page import="java.io.*"%>
<%@page import="java.util.*"%>
<%@page import="javax.xml.parsers.DocumentBuilder"%>
<%@page import="javax.xml.parsers.DocumentBuilderFactory"%>
<%@page import="org.w3c.dom.Document"%>
<%@page import="org.w3c.dom.Element"%>
<%@page import="org.w3c.dom.Node"%>
<%@page import="org.w3c.dom.NodeList"%>
<%
    String crmCode =(String)request.getParameter("crmCode");
    String formatCode =(String)request.getParameter("formatCode");
    String formatTitle =(String)request.getParameter("formatTitle");
    String tableName =(String)request.getParameter("tableName");
	Connection conn =(java.sql.Connection)session.getAttribute("p_conn");
	String path=request.getRealPath();
	
	String fileName=path+"/"+crmCode+"/"+formatCode+"_frm";
	Connection cn=null;
	File jsFile=new File(fileName+".js");
	FileWriter jsFileWrite=new FileWriter(jsFile);;
	File jspFile=new File(fileName+".jsp");
	FileWriter jspFileWrite=new FileWriter(jspFile);;
	File xmlFile=new File(fileName+".XML");
	FileWriter xmlFileWrite=new FileWriter(xmlFile);
	System.out.println("============start xmlJspJsBuilder.jsp =============");
	try
	{
// js write start
	jsFileWrite.write("function extraOnProgramLoad()");
	jsFileWrite.write("\n{");
	jsFileWrite.write("\n}");
	jsFileWrite.write("\nfunction extraOnFieldFocus(currentObject)");
	jsFileWrite.write("\n{");
	jsFileWrite.write("\n}");
	jsFileWrite.write("\nfunction extraOnFieldBlur(currentObject)");
	jsFileWrite.write("\n{");
	jsFileWrite.write("\n}");
	jsFileWrite.write("\nfunction preValidation(gridobj,rowno,colno,colnm,colval)");
	jsFileWrite.write("\n{");
	jsFileWrite.write("\n\tvar status=doOnPreValidation(gridobj,rowno,colno,colnm,colval); ");
	jsFileWrite.write("\n\treturn status; ");
	jsFileWrite.write("\n}");
	jsFileWrite.write("\nfunction extra_cell_validation(gridobj,rowno,colno,colnm,colval)");
	jsFileWrite.write("\n{");
	jsFileWrite.write("\n\tvar status=doOnExtraCellValidation(gridobj,rowno,colno,colnm,colval); ");
	jsFileWrite.write("\n\treturn status; ");
	jsFileWrite.write("\n}");
	jsFileWrite.write("\nfunction doOnRowSelected(id)");
	jsFileWrite.write("\n{");
	jsFileWrite.write("\n\tdoOnRowSelected_V1(this);");
	jsFileWrite.write("\n}");
	jsFileWrite.write("\nfunction myKeyListener(ev,key)");
	jsFileWrite.write("\n{");
	jsFileWrite.write("\n\treturn '';");
	jsFileWrite.write("\n}");
	jsFileWrite.write("\nfunction save_fun()");
	jsFileWrite.write("\n{");
	jsFileWrite.write("\n\tdoOnSave();");
	jsFileWrite.write("\n}");
	jsFileWrite.write("\nfunction afterExecuteQuery(tableName)");
	jsFileWrite.write("\n{");
	jsFileWrite.write("\n}");
	jsFileWrite.close();
// js write end

// jsp header write start
	jspFileWrite.write("<%@page contentType=\"text/html\" pageEncoding=\"UTF-8\"%>");
	jspFileWrite.write("\n<%");
	jspFileWrite.write("\nString path=(String)session.getAttribute(\"p_path\");");
	jspFileWrite.write("\nString textFile=commonClasses.createFormTextFile.writeFormTextFile(path+\"config//"+crmCode+"//\",\""+xmlFileName+");");
	jspFileWrite.write("\n%>");
	jspFileWrite.write("\n<jsp:include page=\"../../jsplib/header_lib.jsp\"></jsp:include>");
	jspFileWrite.write("\n<script src=\"../js/"+formatCode+".js></script>");
	jspFileWrite.write("\n<html>");
	jspFileWrite.write("\n\t<head>");
	jspFileWrite.write("\n\t\t<meta http-equiv=\"Content-Type\" content=\"text/html; charset=iso-8859-1\">");
	jspFileWrite.write("\n\t\t<title>"+formatTitle+"</title>");
	jspFileWrite.write("\n\t</head>");
	jspFileWrite.write("\n\t<body class=\"form_bgcolor\"   onLoad=\"doOnProgramLoad()\">");
	jspFileWrite.write("\n\t\t<form name=\""+formatCode+".jsp\"id=\""+formatCode+"\"method=\"post\" action=\"../../jsplib/commonSaveData.jsp\" accept-charset=\"UTF-8\">");
	jspFileWrite.write("\n\t\t\t<jsp:include page=\"../../jsplib/header_frm.jsp\" flush=\"false\"></jsp:include>");
	jspFileWrite.write("\n\t\t\t<div id=\"data_tabbar\" class=\"dhtmlxTabBar\" imgpath=\"../../codebase/imgs/\" style=\"width:1000px; height:390px;\">");
	jspFileWrite.write("\n\t\t\t\t<div id=\"dataGrid\" name=\"Data Grid\" width=\"100px\">");
	jspFileWrite.write("\n\t\t\t<table border=\"1px\" bordercolor=\"#B1C3BE\" class=\"for_tabledata_center\">");
	jspFileWrite.write("\n\t\t\t\t\t<div id=\""+tableName+"\" name=\""+tableName+"\" width=\"100px\" height=\"300px\" bordercolor=\"#CCCCCC\">");
	jspFileWrite.write("\n\t\t\t\t\t<\div>");
	jspFileWrite.write("\n\t\t\t\t\t<\div>");
	jspFileWrite.write("\n\t\t\t\t\t<\table>");
	jspFileWrite.write("\n\t\t\t\t<div id=\"dataForm\" name=\"Data Form\" width=\"100px\">");
	jspFileWrite.write("\n\t\t\t<table class=\"for_tabledata_center\">");
// jsp header write end
	String dataformatcoltlr_qry="select dfc_basecolname from dataformatcoltlr where dfc_formatcode ='"+formatCode+"' and nvl(dfc_partofpk,'N')='Y' order by dfc_dispseq";
	PreparedStatement  dataformathdrPs= conn.prepareStatement(dataformatcoltlr_qry);
	ResultSet dataformathdrRs=dataformathdrPs.executeQuery();
	String pkList="X";
	while(dataformathdrRs.next())
	{
		if(pkList.equals("X"))
		{
			pkList=dataformathdrRs.getString(1);
		}
		else
		{
			pkList=pkList+","+dataformathdrRs.getString(1);
		}
	}
	dataformathdrPs.close();
	dataformathdrRs.close();

// xml witer header start
	xmlFileWrite.write("\n<?xml version=\"1.0\" encoding=\"iso-8859-1\"?>");
	xmlFileWrite.write("\n<form>");
	xmlFileWrite.write("\n\t<framework_version>1</framework_version>");
	xmlFileWrite.write("\n\t<tree>`</tree>");
	xmlFileWrite.write("\n\t<title>"+formatTitle+"</title>");
	xmlFileWrite.write("\n\t<table id=\""+tableName+"\">");
	xmlFileWrite.write("\n\t<type>master</type>");
	xmlFileWrite.write("\n\t<query>`</query>");
	xmlFileWrite.write("\n\t<database_block>y</database_block>");
	xmlFileWrite.write("\n\t<primary_key_fields>"+pkList+"</primary_key_fields>");
	xmlFileWrite.write("\n\t<foreign_key_fields>`</foreign_key_fields>");
	xmlFileWrite.write("\n\t<autoAddNewRow>n</autoAddNewRow>");
	xmlFileWrite.write("\n\t<deleteAllow>y<deleteAllow>");
	xmlFileWrite.write("\n\t<deleteValidateQuery>select 0 from dual</deleteValidateQuery>");
	xmlFileWrite.write("\n\t<modifyValidateQuery>select 0 from dual</modifyValidateQuery>");
	xmlFileWrite.write("\n\t<fields>");
// xml witer header end
	dataformatcoltlr_qry="select dfc_basecolname, dfc_basecoltitle, dfc_basecolhdorno, decode(dfc_datatype,'C','varchar2',decode(dfc_datatype,'D','date','number'))  ";
	dataformatcoltlr_qry=dataformatcoltlr_qry+" dfc_datatype, dfc_width, dfc_partofpk,dfc_entryitem, dfc_dispseq, nvl(dfc_minwidth,'`') dfc_minwidth,"
	dataformatcoltlr_qry=dataformatcoltlr_qry+"nvl(dfc_maxwidth,'`') dfc_maxwidth, dfc_minval, dfc_maxval,";
	dataformatcoltlr_qry=dataformatcoltlr_qry+" decode(dfc_blnkalw,'Y','N','Y') dfc_blnkalw,dfc_iscodefld, dfc_alwnewval, dfc_alwupdval, dfc_case,";
	dataformatcoltlr_qry=dataformatcoltlr_qry+" dfc_othvalref, dfc_lovtable, dfc_lovcol1, ";
	dataformatcoltlr_qry=dataformatcoltlr_qry+" dfc_lovcol2,dfc_lovcol1nm, dfc_lovcol2nm, dfc_valfrom, dfc_table, dfc_valcol, dfc_dispcol";
	dataformatcoltlr_qry=dataformatcoltlr_qry+" from dataformatcoltlr where dfc_formatcode ='"+formatCode+"' order by dfc_dispseq";
	dataformathdrPs= conn.prepareStatement(dataformatcoltlr_qry);
	dataformathdrRs=dataformathdrPs.executeQuery();
	while(dataformathdrRs.next())
	{
	   String dfc_basecolname=rs.getString(1);
		String dfc_basecoltitle=rs.getString(2);
		String dfc_basecolhdorno=rs.getString(3);
		String dfc_datatype=rs.getString(4);
		String dfc_width==rs.getString(5);
		String dfc_partofpk=rs.getString(6);
		String dfc_entryitem=rs.getString(7);
		int dfc_dispseq=rs.getInt(8);
		int dfc_minwidth=rs.getInt(9);
		int dfc_maxwidth=rs.getInt(10);
		iString dfc_minval=rs.getString(11);
		String dfc_maxval=rs.getString(12);
		String dfc_blnkalw=rs.getString(13);
		String dfc_iscodefld=rs.getString(14);
		String dfc_alwnewval=rs.getString(15);
		String dfc_alwupdval=rs.getString(16);
		String dfc_case=rs.getString(17);
		String dfc_othvalref=rs.getString(18);
		String dfc_lovtable=rs.getString(19);
		String dfc_lovcol1=rs.getString(20);
		String dfc_lovcol2=rs.getString(21);
		String dfc_lovcol1nm=rs.getString(22);
		String dfc_lovcol2nm=rs.getString(23);
		String dfc_valfrmdm=rs.getString(24);
		String dfc_table=rs.getString(25);
		String dfc_valcol=rs.getString(26);
		String dfc_dispcol=rs.getString(27);
		xmlFileWrite.write("\n\t\t<field id=\""+dfc_basecolname+"\">");
		xmlFileWrite.write("\n\t\t\t<fieldquery>`</fieldquery>");
		xmlFileWrite.write("\n\t\t\t<fieldquery_map>`</fieldquery_map>");
		xmlFileWrite.write("\n\t\t\t<populateQuery>`</populateQuery>");
		xmlFileWrite.write("\n\t\t\t<mapToField>`</mapToField>");
		xmlFileWrite.write("\n\t\t\t<divObject>`</divObject>");
		xmlFileWrite.write("\n\t\t\t<prompt_id>"+"lbl_"+dfc_basecolname+"\"</prompt_id>");
		xmlFileWrite.write("\n\t\t\t<prompt>"+dfc_basecoltitle+"</prompt>");
		xmlFileWrite.write("\n\t\t\t<localePromptId>`</localePromptId>");
		xmlFileWrite.write("\n\t\t\t<database>y</database>");
		xmlFileWrite.write("\n\t\t\t<column_nm>\""+dfc_basecolname+"\"</column_nm>");
		xmlFileWrite.write("\n\t\t\t<datatype>"+dfc_datatype+"</datatype>");
		xmlFileWrite.write("\n\t\t\t<justify>l</justify>");
		xmlFileWrite.write("\n\t\t\t<case_restriction>"+dfc_case+"</case_restriction>");
		xmlFileWrite.write("\n\t\t\t<enabled>y</enabled>");
		xmlFileWrite.write("\n\t\t\t<visible>y</visible>");
		xmlFileWrite.write("\n\t\t\t<min_length>"+dfc_minwidth+"</min_length>");
		xmlFileWrite.write("\n\t\t\t<max_length>"+dfc_maxwidth+"</max_length>");
		xmlFileWrite.write("\n\t\t\t<lowest_value>`</lowest_value>");
		xmlFileWrite.write("\n\t\t\t<highest_value>`</highest_value>");
		xmlFileWrite.write("\n\t\t\t<required>"+dfc_blnkalw+"</required>");
		xmlFileWrite.write("\n\t\t\t<format_mask>`</format_mask>");
		xmlFileWrite.write("\n\t\t\t<initial_value>`</initial_value>");
		xmlFileWrite.write("\n\t\t\t<isa_code_field>"+dfc_iscodefld+"</isa_code_field>");
		xmlFileWrite.write("\n\t\t\t<not_allowed_char>`</not_allowed_char>");
		xmlFileWrite.write("\n\t\t\t<lovname>lov</lovname>");
		xmlFileWrite.write("\n\t\t\t<lovqry>n</lovqry>");
		xmlFileWrite.write("\n\t\t\t<column_mapping>`</column_mapping>");
		xmlFileWrite.write("\n\t\t\t<required_in_table>n</required_in_table>");
		xmlFileWrite.write("\n\t\t\t<column_type>`</column_type>");
		xmlFileWrite.write("\n\t\t\t<combo_value_prompts>`</combo_value_prompts>");
		xmlFileWrite.write("\n\t\t\t<display_width>`</display_width>");
		xmlFileWrite.write("\n\t\t\t<save_required>y</save_required>");
		xmlFileWrite.write("\n\t\t\t<copy_value_from>`</copy_value_from>");
		xmlFileWrite.write("\n\t\t\t<hint>hint text</hint>");
		xmlFileWrite.write("\n\t\t\t<copy_value_from>`</copy_value_from>");
		xmlFileWrite.write("\n\t\t<\field>");
	
	
		jspFileWrite.write("\n\t\t\t\t<tr>>");
		jspFileWrite.write("\n\t\t\t\t\t<td>>");
		jspFileWrite.write("\n\t\t\t\t\t<\t<label id=\""+"lbl_"+dfc_basecolname+"\">"+dfc_basecoltitle+"\"+</label>");
		jspFileWrite.write("\n\t\t\t\t\t\t<input type=\"text\" name=\""+dfc_basecolname+" id=\""+dfc_basecolname+"\" onFocus=\"doOnFieldFocus(this)\" onBlur=\"doOnFieldBlur(this)\">");
		jspFileWrite.write("\n\t\t\t\t\t</td>>");
		jspFileWrite.write("\n\t\t\t\t</tr>>");
	}
	dataformathdrPs.close();
	dataformathdrRs.close();
	xmlFileWrite.write("\n\t\t</fields>");
	xmlFileWrite.write("\n</form>");
	xmlFileWrite.close();
// xml witer end
	jspFileWrite.write("\n\t\t\t</table>");
	jspFileWrite.write("\n</html>");
	jspFileWrite.write("\n\t\t</form>");
	jspFileWrite.write("\n\t</body>");
	jspFileWrite.close();
// jsp write end
	String PROGRAM_MST_GEN_sel_qry="select count(1) from PROGRAM_MST_GEN where upper(PRGH_CODE)='"+formatCode.toUpperCase()+"'";
	PreparedStatement  PROGRAM_MST_GEN_sel_qryPs= conn.prepareStatement(PROGRAM_MST_GEN_sel_qry);
	ResultSet PROGRAM_MST_GEN_sel_qryRs=PROGRAM_MST_GEN_sel_qryPs.executeQuery();
	if(PROGRAM_MST_GEN_sel_qryRs.next())
	{
		int cnt=PROGRAM_MST_GEN_sel_qryRs.getInt(1);
		if(cnt==0)
		{
			String PROGRAM_MST_GEN_qry="insert into PROGRAM_MST_GEN (PRGH_TYPE, PRGH_CODE, PRGH_MODULE, PRGH_TITLE, PRGH_DESC, prgh_progfilename)";
			PROGRAM_MST_GEN_qry=PROGRAM_MST_GEN_qry+" values('P','"+formatCode+"','MAN'"+"'"+formatTitle+"','"+formatCode+".jsp')";
			PreparedStatement  PROGRAM_MST_GEN_qryPs= conn.prepareStatement(PROGRAM_MST_GEN_qry);
			cnt=PROGRAM_MST_GEN_qryPs.executeUpdate();
		}
	}
	System.out.println("============start xmlJspJsBuilder.jsp =============");
}
catch(Exception e)
{
	System.out.println("Exception Occured in xmlJspJsFileWrite :-"+e);
}
}

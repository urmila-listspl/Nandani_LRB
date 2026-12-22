<%@page contentType="text/html;charset=UTF-8"%>
<%@page import="java.sql.*"%>
<%@page import="java.io.*"%>
<%@page import="java.util.*"%>
<%@page import="java.lang.Integer"%>
<%@page import="java.util.Date"%>
<%@page import="java.text.DateFormat"%>
<%@page import="java.text.SimpleDateFormat"%>
<%@page import="com.google.gson.*"%>
<%!
String returnStr = null;
%>
<%
	String queryid = request.getParameter("queryid");
	int flag 	   = 0;
	FileWriter fw  = null;
	try
	{
		String maphdrQuery = "select 'insert into DEFREPQRYMAPHDR(DRQMHDR_TABLECODE, DRQMHDR_DEFID, DRQMHDR_QUERY, DRQMHDR_DEFNAME, DRQMHDR_ALIASNAME, DRQMHDR_QUERYTYPE, ";
		maphdrQuery = maphdrQuery + " DRQMHDR_GRANDSUM, DRQMHDR_SAVESTATUS, DRQMHDR_QUERYSTATUS, DRQMHDR_TABLETYPE, DRQMHDR_GROUPCOMBT, DRQMHDR_SUMMPOST, DRQMHDR_TABLEALIAS, ";
		maphdrQuery = maphdrQuery + " DRQMHDR_EXTRACOND, T_SELQRY, T_SELSUMQRY, T_STRTAB, T_WHRCOND, T_GRPBYCLAUS, T_HVNGCOND, T_OSGSUMQRY, T_ORDBYCLAUS, T_GRPSUMQRY1, ";
		maphdrQuery = maphdrQuery + " T_GRPSUMQRY2, T_GRPSUMQRY3, T_TOTSUMQRY1, T_TOTSUMQRY2, T_TOTSUMQRY3, DRQMHDR_ENTDT, DRQMHDR_ENTBY, DRQMHDR_AUTHDT, DRQMHDR_AUTHBY, ";
		maphdrQuery = maphdrQuery + " DRQMHDR_STATUS) ";
		maphdrQuery = maphdrQuery + " values('''||drqmhdr_tablecode||''',''$'||drqmhdr_defid||'$'','''||drqmhdr_query||''','''||drqmhdr_defname||''','''||drqmhdr_aliasname||''',";
		maphdrQuery = maphdrQuery + " '''|| ";
		maphdrQuery = maphdrQuery + " drqmhdr_querytype||''','''||drqmhdr_grandsum||''','''||drqmhdr_savestatus||''','''||drqmhdr_querystatus||''','''||drqmhdr_tabletype||''',";
		maphdrQuery = maphdrQuery + " '''|| ";
		maphdrQuery = maphdrQuery + " drqmhdr_groupcombt||''','''||drqmhdr_summpost||''','''||drqmhdr_tablealias||''','''||drqmhdr_extracond||''','''|| ";
		maphdrQuery = maphdrQuery + " replace(t_selqry,'''','''''')||''','''||replace(T_SELSUMQRY,'''','''''')||''','''||replace(T_STRTAB,'''','''''')||''', ";
		maphdrQuery = maphdrQuery + " '''||replace(T_WHRCOND,'''','''''')||''','''||replace(T_GRPBYCLAUS,'''','''''')||''','''|| ";
		maphdrQuery = maphdrQuery + " replace(T_HVNGCOND,'''','''''')||''','''||replace(T_OSGSUMQRY,'''','''''')||''','''|| "; 
		maphdrQuery = maphdrQuery + " replace(T_ORDBYCLAUS,'''','''''')||''','''||T_GRPSUMQRY1||''','''||T_GRPSUMQRY2||''','''||T_GRPSUMQRY3||''','''|| ";
		maphdrQuery = maphdrQuery + " T_TOTSUMQRY1||''','''||T_TOTSUMQRY2||''','''||T_TOTSUMQRY3||''', ";
		maphdrQuery = maphdrQuery + " '||decode(DRQMHDR_ENTDT, null, 'null','to_date('''||DRQMHDR_ENTDT||''',''dd/mm/yyyy'')')||','''||DRQMHDR_ENTBY||''', ";
		maphdrQuery = maphdrQuery + " '||decode(DRQMHDR_AUTHDT, null, 'null','to_date('''||DRQMHDR_AUTHDT||''',''dd/mm/yyyy'')')||','''||DRQMHDR_AUTHBY||''', ";
		maphdrQuery = maphdrQuery + " '''||DRQMHDR_STATUS||''')' from defrepqrymaphdr where drqmhdr_defid = '"+queryid+"' ";
	
		java.sql.Connection cn      = (java.sql.Connection) session.getAttribute("p_conn");
		PreparedStatement maphdrps 	= cn.prepareStatement(maphdrQuery);
		ResultSet maphdrrs 			= maphdrps.executeQuery();
		String queryStr 			= queryid+"#";
		
		while(maphdrrs.next())
		{
			queryStr = queryStr + maphdrrs.getString(1)+ "#";
		}
		
		if(maphdrrs != null)
			maphdrrs.close();
		if(maphdrps != null)
			maphdrps.close();	
		
		String maptlrQuery = " select 'insert into defrepqrymaptlr(DRQM_TABLECODE, DRQM_COLOMNCODE, DRQM_SELECT, DRQM_DISPSEQ, DRQM_SORTORDER, DRQM_COUNTBY, DRQM_SUMOF, ";
		maptlrQuery = maptlrQuery + " DRQM_AVGOF, DRQM_DEFID, DRQM_SORTBY, DRQM_FIELDTYPE, DRQM_EXPRESSION, DRQM_ALIGN, DRQM_SUMMARY1, DRQM_SUMMARY2, DRQM_SUMMARY3, DRQM_WIDTH, ";
		maptlrQuery = maptlrQuery + " DRQM_CEALIASCODE, DRQM_CENAME, DRQM_ALSOGRPFLD, DRQM_TABLEALIAS, DRQM_FIELDALIAS, DRQM_FIELDSEQ, DRQM_ENTDT, DRQM_ENTBY, DRQM_AUTHDT, ";
		maptlrQuery = maptlrQuery + " DRQM_AUTHBY, DRQM_STATUS) ";
		maptlrQuery = maptlrQuery + " values('''|| ";
		maptlrQuery = maptlrQuery + " DRQM_TABLECODE||''','''||DRQM_COLOMNCODE||''','''||DRQM_SELECT||''','''||DRQM_DISPSEQ||''','''||DRQM_SORTORDER||''','''||DRQM_COUNTBY||''', ";
		maptlrQuery = maptlrQuery + " '''||DRQM_SUMOF||''','''|| DRQM_AVGOF||''',''$'||  ";
		maptlrQuery = maptlrQuery + " DRQM_DEFID||'$'','''||DRQM_SORTBY||''','''||DRQM_FIELDTYPE||''', ";
		maptlrQuery = maptlrQuery + " '''||replace(DRQM_EXPRESSION,'''','''''')||''', ";
		maptlrQuery = maptlrQuery + " '''||DRQM_ALIGN||''','''||DRQM_SUMMARY1||''', ";
		maptlrQuery = maptlrQuery + " '''||DRQM_SUMMARY2||''','''|| DRQM_SUMMARY3||''','''|| "; 
		maptlrQuery = maptlrQuery + " DRQM_WIDTH||''','''||DRQM_CEALIASCODE||''','''||DRQM_CENAME||''','''||DRQM_ALSOGRPFLD||''','''||DRQM_TABLEALIAS||''', ";
		maptlrQuery = maptlrQuery + " '''||DRQM_FIELDALIAS||''','''||DRQM_FIELDSEQ||''','||decode(DRQM_ENTDT, null, 'null','to_date('''||DRQM_ENTDT||''',''dd/mm/yyyy'')')||', ";
		maptlrQuery = maptlrQuery + " '''||DRQM_ENTBY||''', ";
		maptlrQuery = maptlrQuery + " '||decode(DRQM_AUTHDT, null, 'null','to_date('''||DRQM_AUTHDT||''',''dd/mm/yyyy'')')||','''||DRQM_AUTHBY||''', ";
		maptlrQuery = maptlrQuery + " '''||DRQM_STATUS ";
		maptlrQuery = maptlrQuery + " ||''')' from defrepqrymaptlr where DRQM_DEFID = '"+queryid+"' ";
		
		PreparedStatement maptlrps 	= cn.prepareStatement(maptlrQuery);
		ResultSet maptlrrs 			= maptlrps.executeQuery();
		
		while(maptlrrs.next())
		{
			queryStr = queryStr + maptlrrs.getString(1)+ "#";
		}
		
		if(maptlrrs != null)
			maptlrrs.close();
		if(maptlrps != null)
			maptlrps.close();	
			
		
		String tablejoinQuery = "select 'insert into REPQRY_TBLJOINCOND(QRYID, TBLNM, TBLCOLUMN1, JOINCOLUMN1, TBLCOLUMN2, JOINCOLUMN2, TBLCOLUMN3, JOINCOLUMN3, TBLCOLUMN4, ";
		tablejoinQuery = tablejoinQuery + "	JOINCOLUMN4, TBLCOLUMN5, JOINCOLUMN5, SELECTTABLE, TQTYPE, TQID, ALIASNAME, TABLESEQUENCE, ENTDT, ENTBY, AUTHDT, AUTHBY, STATUS) ";
		tablejoinQuery = tablejoinQuery + " values(''$'|| ";
		tablejoinQuery = tablejoinQuery + " QRYID||'$'','''||TBLNM||''','''||TBLCOLUMN1||''','''||JOINCOLUMN1||''','''||TBLCOLUMN2||''','''||JOINCOLUMN2||''','''||TBLCOLUMN3 ";
		tablejoinQuery = tablejoinQuery + " ||''','''||JOINCOLUMN3||''','''||TBLCOLUMN4||''','''|| ";
		tablejoinQuery = tablejoinQuery + " JOINCOLUMN4||''','''||TBLCOLUMN5||''','''||JOINCOLUMN5||''','''||SELECTTABLE||''','''||TQTYPE ";
		tablejoinQuery = tablejoinQuery + " ||''','''||TQID||''','''||ALIASNAME||''','''||TABLESEQUENCE ";
		tablejoinQuery = tablejoinQuery + " ||''','||decode(ENTDT, null, 'null','to_date('''||ENTDT||''',''dd/mm/yyyy'')')||','''||ENTBY ";
		tablejoinQuery = tablejoinQuery + " ||''','||decode(AUTHDT, null, 'null','to_date('''||AUTHDT||''',''dd/mm/yyyy'')')||','''|| AUTHBY||''','''|| STATUS ";
		tablejoinQuery = tablejoinQuery + " ||''')' from REPQRY_TBLJOINCOND where QRYID = '"+queryid+"' ";
			
		PreparedStatement tablejoinps 	= cn.prepareStatement(tablejoinQuery);
		ResultSet tablejoinrs 			= tablejoinps.executeQuery();
		
		while(tablejoinrs.next())
		{
			queryStr = queryStr + tablejoinrs.getString(1)+ "#";
		}
		
		if(tablejoinrs != null)
			tablejoinrs.close();
		if(tablejoinps != null)
			tablejoinps.close();	
	
		String groupingsetQuery = " select 'insert into groupingsets(GS_TABLEALIASNAME1, GS_GROUP1, GS_EXPRESSION1, GS_TABLEALIASNAME2, GS_EXPRESSION2, GS_GROUP2, GS_GROUP3, "; 
		groupingsetQuery = groupingsetQuery + " GS_EXPRESSION3, GS_TABLEALIASNAME3, GS_GROUP4, GS_EXPRESSION4, GS_GROUP5, GS_EXPRESSION5, GS_TABLEALIASNAME4, GS_TABLEALIASNAME5, ";
		groupingsetQuery = groupingsetQuery + " GS_DEFID, ";
		groupingsetQuery = groupingsetQuery + " GS_SEQNO, GS_QRYID, GS_ENTDT, GS_ENTBY, GS_AUTHDT, GS_AUTHBY, GS_STATUS) ";
		groupingsetQuery = groupingsetQuery + " values('''|| ";
		groupingsetQuery = groupingsetQuery + " GS_TABLEALIASNAME1||''','''||GS_GROUP1||''','''||GS_EXPRESSION1||''','''||GS_TABLEALIASNAME2||''','''||GS_EXPRESSION2||''','''|| ";
		groupingsetQuery = groupingsetQuery + " GS_GROUP2||''', ";
		groupingsetQuery = groupingsetQuery + " '''||GS_GROUP3||''','''||GS_EXPRESSION3||''','''||GS_TABLEALIASNAME3||''','''||GS_GROUP4||''','''||GS_EXPRESSION4||''', ";
		groupingsetQuery = groupingsetQuery + " '''||GS_GROUP5||''','''|| "; 
		groupingsetQuery = groupingsetQuery + " GS_EXPRESSION5||''','''||GS_TABLEALIASNAME4||''','''||GS_TABLEALIASNAME5||''','''||GS_DEFID||''','''||GS_SEQNO||''', ";
		groupingsetQuery = groupingsetQuery + " ''$'||GS_QRYID||'$'', ";
		groupingsetQuery = groupingsetQuery + " '||decode(GS_ENTDT, null, 'null','to_date('''||GS_ENTDT||''',''dd/mm/yyyy'')')||','''||GS_ENTBY||''', ";
		groupingsetQuery = groupingsetQuery + " '||decode(GS_AUTHDT, null, 'null','to_date('''||GS_AUTHDT||''',''dd/mm/yyyy'')')||','''||GS_AUTHBY||''','''||GS_STATUS||''')' "; 
		groupingsetQuery = groupingsetQuery + " from groupingsets where GS_QRYID = '"+queryid+"' ";
	
		PreparedStatement groupingsetps 	= cn.prepareStatement(groupingsetQuery);
		ResultSet groupingsetrs 			= groupingsetps.executeQuery();
		
		while(groupingsetrs.next())
		{
			queryStr = queryStr + groupingsetrs.getString(1)+ "#";
		}
		
		if(groupingsetrs != null)
			groupingsetrs.close();
		if(groupingsetps != null)
			groupingsetps.close();	
			
		SimpleDateFormat simpleDateFormat = new SimpleDateFormat("yyyyMMdd_hhmmss");
		Date date 		= new Date();	
		String path	    = (String)session.getAttribute("p_path");
		String filename = queryid+"_"+simpleDateFormat.format(date)+".sql";
		String filepath = path+"QUERY/"+filename;
		File file       = new File(filepath);
		fw 				= new FileWriter(file);
		fw.write(queryStr);
		returnStr 		= "Successfully Imported";	
	}
	catch(Exception e){e.printStackTrace(); returnStr = "Error Occured : "+e.getMessage();}		
	finally{
		if(fw != null)
			fw.close();
	}
	
%>
<%=returnStr%>
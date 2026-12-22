<%@ page contentType="text/html; charset=UTF-8" pageEncoding="iso-8859-1" language="java" import="java.sql.*" errorPage="" %>
<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml">
<head>
<meta http-equiv="Content-Type" content="text/html; charset=iso-8859-1" />
<title>Untitled Document</title>
</head>
	<%@page import="java.sql.*"%>
	<%@page import="java.io.*"%>
	<%@page import="java.util.*"%>
	<%
	response.getCharacterEncoding();
	request.getCharacterEncoding();
	
	// To detete cookies
	//-----------
    File temp = File.createTempFile("temp", ".txt");
    temp.deleteOnExit();
    FileWriter fileoutput = new FileWriter(temp);
    BufferedWriter buffout = new BufferedWriter(fileoutput);   
    buffout.close();
    fileoutput.close();
    temp.delete();
	//----------
	
	
	request.setCharacterEncoding("UTF-8");
	System.out.println("Initials :-"+session.getAttribute("p_usm_initials"));
	%>
<div class="form_headerandfooter_bgclr" >
		<table border="1px" cellpadding="0" cellspacing="0" bordercolor="#B1C3BE" class="for_tabledata_center" width="100%" >
			<tr class="for_tabledata_center">
				
		<td width="12%" height="15px"><img src="../../images/list-report-125X40.png" width="125" height="40"></td><!--src="../../images/Fortune-track.png"-->
				<td class="form_name"><input name="frm_name" type="text" id="frm_name" class="form_name"  value=""  onFocus="navigateFirstItem(this)" readonly="true">
				<input name="allowFieldFocus" type="text" id="allowFieldFocus" value=""  onFocus="navigateReadOnlyItem()" style="width:0;height:0;border:none">
				</td> 
		<td width="20%">
			<table >
                 <tr>
                        <td  height="15px"><label name="lbl_loguser" id="lbl_loguser">&nbsp;Login User:</label></td>
                        <td ><label name="loguser" id="loguser"><div align="left"><%=session.getAttribute("p_user_name")%></div></label></td>
                 </tr>
				 
            </table>
			<table>
				 <tr>
				 	<td>
				 		<td  height="15px"><label name="lbl_company" id="lbl_company" style="display:none">Company:</label></td>
						<td ><label name="companyCode" id="companyCode"><div align="left" style="display:none"><%=session.getAttribute("p_cmp")%></div></label></td>
				 	</td>
				 </tr>
			</table>
			  </td>
			</tr>
			<tr align="center" class="for_tabledata_center">
				
			</tr>
			<tr class="for_tabledata_center" style="display:none">
				<td colspan="3" style="border-top-color:#000000">
				<input name="checkboxId" id="checkboxId" type="checkbox"/>
					<input name="lbl_entryby" type="text" id="lbl_entryby" class="smallLabelStyle" value="Entry By :" onFocus="navigateFirstItem(this)" readonly="true">
					<input name="entryby" type="text" id="entryby" class="textStyle" value="<%=session.getAttribute("p_usm_initials")%>" onFocus="navigateFirstItem(this)" readonly="true">
					<input name="lbl_entrydate" type="text" id="lbl_entrydate" value="Date :" class="smallLabelStyle" onFocus="navigateFirstItem(this)" readonly="true">
					<input name="entrydate" type="text" id="entrydate" class="textStyle"  value="<%=session.getAttribute("p_login_date")%>" onFocus="navigateFirstItem(this)" readonly="true">
					<input name="lbl_authby" type="text" id="lbl_authby" class="largeLabelStyle" onFocus="navigateFirstItem(this)" value= "Authorized By :" size="17" readonly="true">
					<input name="authby" type="text" id="authby" class="textStyle" style="smallLabel" onFocus="navigateFirstItem(this)" readonly="true">
					<input name="lbl_authdate" type="text" id="lbl_authdate" value="Date :" class="smallLabelStyle" readonly="true">
					<input name="authdate" type="text" id="authdate" class="textStyle" onFocus="navigateFirstItem()" readonly="true">
					<input name="lbl_entrystatus" type="text" id="lbl_entrystatus" class="largeLabelStyle" onFocus="navigateFirstItem(this)" value="Entry Status :" readonly="true" >
					<input name="dummyentrystatus" type="text" id="dummyentrystatus" class="textStyle" value="New" onFocus="navigateFirstItem(this)" readonly="true">
					<input name="entrystatus" type="hidden" id="entrystatus" value="P" >
					<input name="cur_year" type="hidden" id="cur_year" value="<%=session.getAttribute("p_current_year")%>">
					<input name="sessionid" type="hidden" id="sessionid"	value="<%=session.getId()%>">
					<input name="conso_appl" type="hidden" id="conso_appl"  value="<%=session.getAttribute("p_conso_appl")%>">
					<input name="suborgappro_appl" type="hidden" id="suborgappro_appl"  value="<%=session.getAttribute("p_suborgappro_appl")%>">
					<input name="subldgappro_appl" type="hidden" id="subldgappro_appl"  value="<%=session.getAttribute("p_subldgappro_appl")%>">
					<input name="modtrace_gen" type="hidden" id="modtrace_gen" value="null">
					<!--<input name="module_name" type="hidden" id="module_name" value="null">-->
					<input name="localeNameStr" type="hidden" id="localeNameStr" value="<%=session.getAttribute("p_locale")%>">
                    <input name="helpKeyOne" type="hidden" id="helpKeyOne" value="<%=session.getAttribute("p_helpKeyOne")%>">
                    <input name="helpKeyTwo" type="hidden" id="helpKeyTwo" value="<%=session.getAttribute("p_helpKeyTwo")%>">
					<input name="usrtype" type="hidden" id="usrtype"	value="<%=session.getAttribute("p_type")%>">
					<input name="company" type="hidden" id="company"	value="<%=session.getAttribute("p_cmp")%>">
					<input name="authstr" type="text" id="authstr"	value="">
					<input name="authstrOld" type="hidden" id="authstrOld"	value="<%=session.getAttribute("p_auth_str")%>">
					<input name="recordStatus" type="hidden" id="recordStatus"	value="<%=session.getAttribute("recordStatus")%>">
					<input name="hid_all_str" type="hidden" id="hid_all_str"	value="">
					<input name="hid_saveWith" type="hidden" id="hid_saveWith"	value="">
					<input name="hid_saveall_str" type="hidden" id="hid_saveall_str" value="">
					<input name="callUrl" type="hidden" id="callUrl"	value="">
					<input name="docUrl" type="hidden" id="docUrl"	value="">
					<input name="callProc" type="hidden" id="callProc"	value="">					
			  </td> 
		  	</tr>
  </table>
</div>
<center id="progressBarDiv" bordercolor="#B1C3BE" align="center" style="display:none">
		<img src="../../images/img_progress.gif" alt="Processing">
	</center>					
</html>
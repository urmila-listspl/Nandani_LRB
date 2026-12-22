<%@page contentType="text/html;charset=UTF-8" pageEncoding="iso-8859-1"%>
<link rel="stylesheet" href="../csslib/common.css">
<!--<script src="../jslib/library.js"></script>-->


<script src="../jslib/commonLibrary.js"></script>
<script src="../jslib/gridFunctions.js"></script>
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
	%>
	<html>  
	<body>
<div class="form_headerandfooter_bgclr" >
		<table border="1px" cellpadding="0" cellspacing="0" bordercolor="#B1C3BE" class="for_tabledata_center" >
			<tr class="for_tabledata_center">
			<td width="14%"   style="border-bottom-color:#000000;border-right-color:#000000;border-top-color:#000000" s>
				<img src="../../images//small.png" width="163" height="65" />
			</td>
				<td width="50%" style="border-bottom-color:#000000;border-top-color:#000000" valign="middle" > 
					<input name="frm_name" type="text" id="frm_name" value="" class="form_name" onFocus="navigateFirstItem(this)" readonly="true"></td>
			 
		<td width="18%" style="border-left-color:#000000;border-bottom-color:#000000;border-top-color:#000000">
				
					<table width="200" border="0" cellpadding="0" cellspacing="0">
                      <tr>
                        <td width="96" height="40"><label name="lbl_loguser" id="lbl_loguser">
                       &nbsp;Login User: 
                        </label></td>
                        <td width="88"><label name="loguser" id="loguser">
                          <div align="left"><%=session.getAttribute("p_user_name")%></div>
                        </label></td>
                      </tr>
                      <tr>
                        <td><label name="lbl_acdyr" id="lbl_acdyr">                       
					 &nbsp;Academic Year: 
                        </label></td>
                        <td><label name="acdyr" id="acdyr">
                       <%=(String)session.getAttribute("p_acadamic_year")%>
                        </label></td>
                      </tr>
                    </table>
			  </td>
			</tr>
			<tr align="center" class="for_tabledata_center" >
				
			</tr>
			<tr><td colspan="3"><label id="school_name"></label>
			</td></tr>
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
					<input name="authstr" type="hidden" id="authstr"	value="<%=session.getAttribute("p_auth_str")%>">
					<input name="sessionid" type="hidden" id="sessionid"	value="<%=session.getId()%>">
					<input name="conso_appl" type="hidden" id="conso_appl"  value="<%=session.getAttribute("p_conso_appl")%>">
					<input name="suborgappro_appl" type="hidden" id="suborgappro_appl"  value="<%=session.getAttribute("p_suborgappro_appl")%>">
					<input name="subldgappro_appl" type="hidden" id="subldgappro_appl"  value="<%=session.getAttribute("p_subldgappro_appl")%>">
					<input name="modtrace_gen" type="hidden" id="modtrace_gen" value="">
					<input name="localeNameStr" type="hidden" id="localeNameStr" value="<%=session.getAttribute("p_locale")%>">
                    <input name="helpKeyOne" type="hidden" id="helpKeyOne" value="<%=session.getAttribute("p_helpKeyOne")%>">
                    <input name="helpKeyTwo" type="hidden" id="helpKeyTwo" value="<%=session.getAttribute("p_helpKeyTwo")%>">
			  </td> 
		  	</tr>
			<tr>
			  <td colspan="3"><input name="process_value" type="hidden" id="process_value" value="Processing Start" ></td>
			</tr>
  </table>
</div>
</body>
</html>